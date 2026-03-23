import React from "react";
import UsernameField from "./UsernameField";
import PasswordField from "./PasswordField";
import Logo from "../assets/Logo.png";
import GoogleLogo from "../assets/google.png";
import EyeOff from "../assets/eye-off.png";
import "../styles/register.css";
export default function Register() {
  return (
    <>
      <div class="body-container-reg">
        <main class="card-container">
          <img src={Logo} alt="Logo" />
          <div class="card-title">
            <p>Daftar</p>
          </div>
          <form class="card-form" action="#">
            <div class="input-group">
              <UsernameField />
            </div>
            <div class="input-group">
              <PasswordField />
            </div>

            <div class="input-group">
              <label class="form-label" for="confirm-password">
                Konfirmasi Kata Sandi
              </label>
              <input
                class="form-input"
                type="password"
                name="confirm-password"
                placeholder="Konfirmasi kata sandi"
              />
              <img class="password-icon" src={EyeOff} alt="eye-off" />
              <div class="form-footer">
                <p>
                  Sudah punya akun? <a href="/login">Masuk</a>
                </p>
              </div>
            </div>

            <button class="form-button form-button-primary" type="submit">
              Daftar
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
