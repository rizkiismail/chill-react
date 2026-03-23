import React from "react";
import "../styles/login.css";
export default function UsernameField() {
  return (
    <>
      <label class="form-label" for="username">
        Username
      </label>
      <input
        class="form-input"
        type="text"
        name="username"
        placeholder="Masukkan username"
      />
    </>
  );
}
