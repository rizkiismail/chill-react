import React from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Logo.png";
import smallLogo from "../assets/movie-open.png";
import avatarIcon from "../assets/avatar.png";
import dropdownIcon from "../assets/dropdown.png";
import "../index.css";
export default function Navbar() {
  return (
    <>
      <header class="navbar">
        <div class="nav-menu">
          <ul>
            <li>
              <picture class="logo">
                <source media="(min-width: 1024px)" srcset={Logo} />
                <img src={smallLogo} alt="logo" />
              </picture>
            </li>
            <li>
              <a href="#">Series</a>
            </li>
            <li>
              <a href="#">Film</a>
            </li>
            <li>
              <a href="#">Daftar Saya</a>
            </li>
          </ul>
        </div>
        <div class="profile">
          <img src={avatarIcon} alt="profile" />
          <span>
            <img class="profile-btn" src={dropdownIcon} alt="dropdown-menu" />
          </span>
          <div class="profile-content">
            <ul>
              <li class="li-account">
                <a href="#">Profil Saya</a>
              </li>
              <li class="li-star">
                <a href="#">Ubah Premium</a>
              </li>
              <li class="li-logout">
                <a href="/login">Keluar</a>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
