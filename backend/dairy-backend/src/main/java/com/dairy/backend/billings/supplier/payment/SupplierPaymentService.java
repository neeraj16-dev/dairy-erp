package com.dairy.backend.billings.supplier.payment;

import com.dairy.backend.auth.User;
import com.dairy.backend.auth.UserRepository;
import com.dairy.backend.billings.supplier.payment.dto.*;
import com.dairy.backend.exception.BadRequestException;
import com.dairy.backend.farmer.Farmer;
import com.dairy.backend.milk.MilkCollection;
import com.dairy.backend.milk.MilkCollectionRepository;
import com.dairy.backend.milk.PaymentStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SupplierPaymentService {

    private final SupplierPaymentRepository paymentRepository;
    private final SupplierPaymentDetailRepository detailRepository;
    private final MilkCollectionRepository milkRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new BadRequestException("User not found"));
    }

    public SupplierPaymentResponse makePayment(SupplierPaymentRequest request) {

        validatePaymentDetails(request);

        User user = getCurrentUser();

        List<MilkCollection> entries = milkRepository.findAllById(request.getMilkCollectionIds());

        if (entries.isEmpty()) {
            throw new BadRequestException("No entries selected");
        }

        // ✅ Check same farmer
        Farmer farmer = entries.get(0).getFarmer();

        for (MilkCollection m : entries) {
            if (!m.getFarmer().getId().equals(farmer.getId())) {
                throw new BadRequestException("All entries must belong to same farmer");
            }

            if (m.getStatus() != PaymentStatus.PENDING) {
                throw new BadRequestException("Only pending entries allowed");
            }
        }

        // ✅ Calculate total
        double total = entries.stream()
                .mapToDouble(MilkCollection::getTotalAmount)
                .sum();

        // ✅ Create Payment
        SupplierPayment payment = SupplierPayment.builder()
                .farmer(farmer)
                .totalAmount(total)
                .paymentDate(LocalDate.now())
                .paymentMethod(request.getPaymentMethod())
                .referenceId(request.getReferenceId())
                .user(user)
                .build();

        payment = paymentRepository.save(payment);

        // ✅ Create Details + update status
        for (MilkCollection m : entries) {

            SupplierPaymentDetail detail = SupplierPaymentDetail.builder()
                    .payment(payment)
                    .milkCollection(m)
                    .amount(m.getTotalAmount())
                    .build();

            detailRepository.save(detail);

            m.setStatus(PaymentStatus.PAID);
        }

        milkRepository.saveAll(entries);

        return SupplierPaymentResponse.builder()
                .paymentId(payment.getId())
                .farmerName(farmer.getName())
                .totalAmount(total)
                .paymentMethod(payment.getPaymentMethod())
                .paymentDate(payment.getPaymentDate())
                .build();
    }

    private void validatePaymentDetails(SupplierPaymentRequest request) {

        switch (request.getPaymentMethod()) {

            case "CASH":
                // ✅ no extra data needed
                break;

            case "UPI":
                if (request.getUpiId() == null || request.getUpiId().isBlank()) {
                    throw new BadRequestException("UPI ID is required");
                }
                break;

            case "BANK":
                if (request.getBankAccountNumber() == null || request.getBankAccountNumber().isBlank()) {
                    throw new BadRequestException("Bank account number required");
                }
                if (request.getIfscCode() == null || request.getIfscCode().isBlank()) {
                    throw new BadRequestException("IFSC code required");
                }
                break;

            default:
                throw new BadRequestException("Invalid payment method");
        }
    }

    public Page<SupplierPaymentHistoryResponse> getPaymentHistory(
            int page,
            int size,
            Integer year,
            Integer month,
            Long farmerId,
            String paymentMethod
    ) {

        User user = getCurrentUser();

        Pageable pageable = PageRequest.of(page, size, Sort.by("paymentDate").descending());

        Page<SupplierPayment> payments = paymentRepository.findByUserId(user.getId(), pageable);

        List<SupplierPaymentHistoryResponse> filtered = payments.stream()
                .filter(p -> farmerId == null || p.getFarmer().getId().equals(farmerId))
                .filter(p -> paymentMethod == null || p.getPaymentMethod().equals(paymentMethod))
                .filter(p -> {
                    if (year == null || month == null) return true;
                    return p.getPaymentDate().getYear() == year &&
                            p.getPaymentDate().getMonthValue() == month;
                })
                .map(SupplierPaymentMapper::toHistory)
                .toList();

        return new PageImpl<>(filtered, pageable, filtered.size());
    }
    public SupplierInvoiceResponse getInvoice(Long paymentId) {

        SupplierPayment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new BadRequestException("Payment not found"));

        List<SupplierPaymentDetail> details =
                detailRepository.findByPaymentId(paymentId);

        List<SupplierInvoiceEntry> entries = details.stream()
                .map(d -> {
                    MilkCollection m = d.getMilkCollection();
                    return new SupplierInvoiceEntry(
                            m.getDate(),
                            m.getType().name(),
                            m.getQuantity(),
                            m.getFat(),
                            m.getRate(),
                            m.getTotalAmount()
                    );
                }).toList();

        return SupplierInvoiceResponse.builder()
                .paymentId(payment.getId())
                .farmerName(payment.getFarmer().getName())
                .paymentMethod(payment.getPaymentMethod())
                .date(payment.getPaymentDate())
                .totalAmount(payment.getTotalAmount())
                .entries(entries)
                .build();
    }
}
