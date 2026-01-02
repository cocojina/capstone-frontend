import React from "react";
import { useOutlet } from "react-router-dom";
import Home from "./Home";
import Header from "../components/header/Header";
// import Header from "../components/header/Header";
// import Footer from "../components/footer/Footer";

function Root() {
  const outlet = useOutlet();
  return (
    <>
      <Header />
      {outlet || <Home />}
      {/* <Footer /> */}
    </>
  );
}

export default Root;
