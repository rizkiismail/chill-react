import React from "react";
import Bluelock from "../assets/posters/bluelock.png";
import MHA from "../assets/posters/mha.png";
import Suzume from "../assets/posters/suzume.png";
import Alice from "../assets/posters/alice.png";
import BigHero from "../assets/posters/bighero.png";
import Duty from "../assets/posters/dutyofschool.png";
import Megan from "../assets/posters/megan.png";
import Stuart from "../assets/posters/stuart.png";
import "../index.css";
export default function FourthCard() {
  return (
    <>
      <section class="section-other">
        <h1>Rilis Baru</h1>
        <div class="scroll-container">
          <div class="scroll-list">
            <img src={Bluelock} alt="bluelock" />
            <img src={MHA} alt="mha" />
            <img src={Suzume} alt="suzume" />
            <img src={Alice} alt="alice" />
            <img src={BigHero} alt="bighero" />
            <img src={Duty} alt="dutyofschool" />
            <img src={Megan} alt="megan" />
            <img src={Stuart} alt="stuart" />
          </div>
        </div>
      </section>
    </>
  );
}
