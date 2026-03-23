import React from "react";
export default function HeroLabel({ title, subtitle }) {
  return (
    <>
      <h4>{title ? title : "Data tidak ditemukan!"}</h4>
      <p>{subtitle ? subtitle : "Data tidak ditemukan !"}</p>
    </>
  );
}
