import React from "react";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import "../index.css";

export default function HomeLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
