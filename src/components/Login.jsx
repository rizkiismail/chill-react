import React from "react";
import UsernameField from "./UsernameField";
import PasswordField from "./PasswordField";
import Logo from "../assets/Logo.png";
import GoogleLogo from "../assets/google.png";
import "../styles/login.css";
export default function Login() {
  return (
    <>
      <div class="body-container">
        <main class="card-container">
          <img src={Logo} alt="Logo" />
          <div class="card-title">
            <p>Masuk</p>
            <p>Selamat datang kembali!</p>
          </div>
          <form class="card-form" action="#">
            <div class="input-group">
              <UsernameField />
            </div>
            <div class="input-group">
              <PasswordField />
              <div class="form-footer">
                <p>
                  Belum punya akun? <a href="/register">Daftar</a>
                </p>
                <a href="#">Lupa kata sandi?</a>
              </div>
            </div>

            <button class="form-button form-button-primary" type="submit">
              Masuk
            </button>
            <p class="separator">Atau</p>
            <button class="form-button form-button-google" type="button">
              <img src={GoogleLogo} alt="google" />
              <p>Masuk dengan Google</p>
            </button>
          </form>
        </main>
      </div>
    </>
  );
}
