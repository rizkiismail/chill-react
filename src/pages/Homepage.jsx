import React from "react";
import HomeLayout from "../layouts/HomeLayout";
import Hero from "../components/Hero";
import FirstCard from "../components/FirstCard";
import SecondCard from "../components/SecondCard";
import ThirdCard from "../components/ThirdCard";
import FourthCard from "../components/FourthCard";
import "../index.css";
export default function Homepage() {
  return (
    <>
      <HomeLayout>
        <Hero />
        <FirstCard />
        <SecondCard />
        <ThirdCard />
        <FourthCard />
      </HomeLayout>
    </>
  );
}
