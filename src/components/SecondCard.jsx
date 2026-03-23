import React from "react";
import Shazam from "../assets/posters/shazam.png";
import Batman from "../assets/posters/batman.png";
import Gotg from "../assets/posters/gotg.png";
import Sonic from "../assets/posters/sonic.png";
import BlackAdam from "../assets/posters/blackadam.png";
import Antman from "../assets/posters/antman.png";
import DrStrange from "../assets/posters/drstrange.png";
import Spiderman from "../assets/posters/spiderman.png";
import "../index.css";
export default function SecondCard() {
  return (
    <>
      <section class="section-other">
        <h1>Top Rating Film dan Series</h1>
        <div class="scroll-container">
          <div class="scroll-list">
            <img src={Shazam} alt="shazam" />
            <img src={Batman} alt="batman" />
            <img src={Gotg} alt="gotg" />
            <img src={Sonic} alt="sonic" />
            <img src={BlackAdam} alt="black adam" />
            <img src={Antman} alt="antman" />
            <img src={DrStrange} alt="dr. strange" />
            <img src={Spiderman} alt="spiderman" />
          </div>
        </div>
      </section>
    </>
  );
}
