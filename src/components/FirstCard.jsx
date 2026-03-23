import React from "react";
import Jurassic from "../assets/cards/card-jurassic.png";
import FastX from "../assets/cards/card-fastx.png";
import Dilan from "../assets/cards/card-dilan.png";
import Avatar from "../assets/cards/card-avatar.png";
import Mermaid from "../assets/cards/card-mermaid.png";
import Tomorrow from "../assets/cards/card-tomorrow.png";
import Shazam from "../assets/cards/card-shazam.png";
import Megan from "../assets/cards/card-megan.png";
import "../index.css";
export default function FirstCard() {
  return (
    <>
      <section class="section-1">
        <h1>Melanjutkan Tonton Film</h1>
        <div class="scroll-container">
          <div class="card-item">
            <img src={Jurassic} alt="card-jurassic" />
            <div class="card-overlay">
              <p>Jurassic World Dominion</p>
              <ul>
                <li class="li-star">5,6</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={FastX} alt="card-fastx" />
            <div class="card-overlay">
              <p>Fast X</p>
              <ul>
                <li class="li-star">5,7</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={Dilan} alt="card-dilan" />
            <div class="card-overlay">
              <p>Dilan</p>
              <ul>
                <li class="li-star">7,1</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={Avatar} alt="card-avatar" />
            <div class="card-overlay">
              <p>Avatar The Way Of Water</p>
              <ul>
                <li class="li-star">7,5</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={Mermaid} alt="card-mermaid" />
            <div class="card-overlay">
              <p>The Little Mermaid</p>
              <ul>
                <li class="li-star">7,2</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={Tomorrow} alt="card-tomorrow" />
            <div class="card-overlay">
              <p>The Tomorrow War</p>
              <ul>
                <li class="li-star">6,6</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={Shazam} alt="card-shazam" />
            <div class="card-overlay">
              <p>Shazam</p>
              <ul>
                <li class="li-star">7,0</li>
              </ul>
            </div>
          </div>
          <div class="card-item">
            <img src={Megan} alt="card-megan" />
            <div class="card-overlay">
              <p>Megan</p>
              <ul>
                <li class="li-star">6,3</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
