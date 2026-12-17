"use client";

import { API_BASE_URL } from "@/lib/api";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Lock, ShieldCheck, Fingerprint, Smartphone, Cloud } from "lucide-react";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        let token = "";

        const contentType = response.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const data = await response.json();
          token = data.token || data.accessToken || data.jwt;
        } else {
          token = await response.text();
        }

        if (token) {
          localStorage.setItem("token", token);
          document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Strict`;

          router.push("/dashboard");
        } else {
          setErrorMessage("Login successful, but no token returned.");
        }
      } else {
        setErrorMessage("Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("Network error. Could not reach server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.splitContainer}>
        {/* Left Section - Form (45%) */}
        <div className={styles.leftPanel}>
          <div className={styles.brandContainer}>
            <div className={styles.logoMark}>D</div>
            <span className={styles.brandText}>Dairy ERP</span>
          </div>

          <div className={styles.formContent}>
            <h1 className={styles.heading}>Hello, Welcome to Dairy ERP</h1>
            <p className={styles.subtitle}>
              Sign in to securely manage your dairy operations
            </p>

            <form onSubmit={handleLogin} className={styles.form}>
              {errorMessage && (
                <div style={{ color: '#dc2626', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px', border: '1px solid #fecaca' }}>
                  {errorMessage}
                </div>
              )}
              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <User className={styles.inputIcon} size={20} />
                  <input
                    id="username"
                    type="text"
                    required
                    className={styles.input}
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.inputGroup}>
                <div className={styles.inputWrapper}>
                  <Lock className={styles.inputIcon} size={20} />
                  <input
                    id="password"
                    type="password"
                    required
                    className={styles.input}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.formActions}>
                <label className={styles.rememberMe}>
                  <input type="checkbox" className={styles.checkbox} />
                  <span>Remember me</span>
                </label>
                <Link href="#" className={styles.forgotPassword}>
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" disabled={isLoading} className={styles.submitButton}>
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <div className={styles.footerContainer}>
              <p className={styles.footerText}>
                Don&apos;t have an account?{" "}
                <Link href="#" className={styles.signUpLink}>
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right Section - Illustration (55%) */}
        <div className={styles.rightPanel}>
          <div className={styles.illustrationWrapper}>
            {/* Abstract Background Shapes */}
            <div className={styles.blob1}></div>
            <div className={styles.blob2}></div>

            {/* Main graphic */}
            <div className={styles.phoneMockup}>
              <div className={styles.phoneScreen}>
                <ShieldCheck size={48} className={styles.shieldIcon} />
                <div className={styles.fingerprintBox}>
                  <Fingerprint size={64} className={styles.fingerprintIcon} />
                  <div className={styles.scanLine}></div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className={styles.floatingCard1}>
              <Lock size={20} className={styles.floatingIcon} />
              <span>Secured</span>
            </div>

            <div className={styles.floatingCard2}>
              <Smartphone size={20} className={styles.floatingIcon} />
              <span>Authenticated</span>
            </div>

            <Cloud size={64} className={styles.floatingCloud1} />
            <Cloud size={48} className={styles.floatingCloud2} />
          </div>
        </div>
      </div>
    </div>
  );
}
