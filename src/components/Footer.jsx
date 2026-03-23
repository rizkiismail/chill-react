import React from "react";
import Logo from "../assets/Logo.png";
import "../index.css";
export default function Navbar() {
  return (
    <>
      <footer>
        <div class="footer-container">
          <div class="copyright-section">
            <img src={Logo} alt="Logo" />
            <p>@2023 Chill All Rights Reserved</p>
          </div>
          <details class="footer-section">
            <summary>Genre</summary>
            <ul>
              <li>Aksi</li>
              <li>Anak-anak</li>
              <li>Anime</li>
              <li>Britania</li>
              <li>Drama</li>
              <li>Fantasi Ilmiah & Fantasi</li>
              <li>Kejahatan</li>
              <li>KDrama</li>
              <li>Komedi</li>
              <li>Petualangan</li>
              <li>Perang</li>
              <li>Romantis</li>
              <li>Sains & Alam</li>
              <li>Thriller</li>
            </ul>
          </details>

          <details class="footer-section">
            <summary>Bantuan</summary>
            <ul class="footer-section2">
              <li>FAQ</li>
              <li>Kontak Kami</li>
              <li>Privasi</li>
              <li>Syarat & Ketentuan</li>
            </ul>
          </details>
        </div>
      </footer>
    </>
  );
}
