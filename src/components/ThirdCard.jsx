import React from "react";
import Avatar from "../assets/posters/avatar.png";
import Devil from "../assets/posters/devil.png";
import Dilan from "../assets/posters/dilan.png";
import DontLook from "../assets/posters/dontlookup.png";
import Mermaid from "../assets/posters/mermaid.png";
import Otto from "../assets/posters/otto.png";
import Rio from "../assets/posters/rio.png";
import Tedlaso from "../assets/posters/tedlaso.png";
import "../index.css";
export default function ThirdCard() {
  return (
    <>
      <section class="section-other">
        <h1>Film Trending</h1>
        <div class="scroll-container">
          <div class="scroll-list">
            <img src={Avatar} alt="avatar" />
            <img src={Devil} alt="devil" />
            <img src={Dilan} alt="dilan" />
            <img src={DontLook} alt="dontlookup" />
            <img src={Mermaid} alt="mermaid" />
            <img src={Otto} alt="otto" />
            <img src={Rio} alt="rio" />
            <img src={Tedlaso} alt="tedlaso" />
          </div>
        </div>
      </section>
    </>
  );
}
