# Dairy ERP

A dairy management system with an admin dashboard and an online store.

## Features

- **Admin dashboard:** farmers, milk collection, stock, products, packaged inventory, employees, supplier billing and orders
- **Online store:** product catalogue, cart, checkout, customer accounts and order history

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, Ant Design
- **Backend:** Spring Boot 4, Java 25, Spring Security (JWT)
- **Database:** PostgreSQL

## Run Locally

You need Node.js, JDK 25, Maven and PostgreSQL, plus an empty database named `dairy_db`.

**Backend** (http://localhost:8080)

Create `backend/dairy-backend/src/main/resources/application-local.properties`:

```properties
DB_URL=jdbc:postgresql://localhost:5432/dairy_db
DB_USERNAME=postgres
DB_PASSWORD=your_password
JWT_SECRET=a_random_string_of_at_least_32_characters
```

```bash
cd backend/dairy-backend
mvn spring-boot:run
```

Tables are created on first start. Admin users have no sign-up page, so add one to the `users` table with a BCrypt-hashed password.

**Frontend** (http://localhost:9002)

```bash
cd frontend
npm install
npm run dev
```

The admin login is at `/dashboard/login`.

## Deployment

- **Backend and database:** Render, using `render.yaml`. Set `CORS_ALLOWED_ORIGINS` to the frontend URL.
- **Frontend:** Vercel, with the root directory set to `frontend`. Set `NEXT_PUBLIC_API_URL` to the backend URL.
