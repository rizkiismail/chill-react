import React from "react";
import EyeOff from "../assets/eye-off.png";
import "../styles/login.css";
export default function PasswordField() {
  return (
    <>
      <label class="form-label" for="password">
        Kata Sandi
      </label>
      <input
        class="form-input"
        type="password"
        name="password"
        placeholder="Masukkan kata sandi"
      />
      <img class="password-icon" src={EyeOff} alt="eye-off" />
    </>
  );
}
