import React, { useState } from "react";
import Header from "../Components/Header";
import Banner from "../Components/Banner";
import Collections from "../Components/Collections";
import WomanCollections from "../Components/WomanCollections";
import Footer from "../Components/Footer";
import { Gents, Ladies } from "../data";

const MainPage = () => {
  const [gentsFashion, setGentsFashion] = useState(Gents);
  const [ladiesFashion, setLadiesFashion] = useState(Ladies);
  return (
    <>
      <Header />
      <Banner />
      <Collections gentsFashion={gentsFashion} />
      <WomanCollections ladiesFashion={ladiesFashion} />
      <Footer />
    </>
  );
};

export default MainPage;
