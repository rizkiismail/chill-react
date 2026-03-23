import React from "react";
import HeroLabel from "./HeroLabel";
import AudioIcon from "../assets/volume-off.png";
import "../index.css";
export default function Hero() {
  return (
    <>
      <section class="hero-section">
        <div class="hero-content">
          <HeroLabel
            title="Duty After School"
            subtitle="Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk
            siswa sekolah menengah. Mereka pun segera menjadi pejuang garis
            depan dalam perang."
          ></HeroLabel>
          <div class="hero-details">
            <div class="hero-btn">
              <button class="btn-start">Mulai</button>
              <button class="btn-detail">
                <img src="images/detail.png" alt="" />
                Selengkapnya
              </button>
              <span class="circle">18+</span>
            </div>
            <img class="circle-volume" src={AudioIcon} alt="volume-off" />
          </div>
        </div>
      </section>
    </>
  );
}
