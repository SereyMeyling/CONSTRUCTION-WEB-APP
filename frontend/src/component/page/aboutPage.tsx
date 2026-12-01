import React from "react";
import Header from "../header";
import Footer from "../footer";
import MemberImg from "../../../public/img/img9.jpg";
import linkdin from "../../../public/svg/linkedin.svg";
import AboutUs from "../aboutus";

import Hero from "../hero";
import LastestTeam from "../LastestMemberTeam/lastestTeam";
export default function About() {
  return (
    <>
      <Header></Header>
      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading="About Us"
          text="  We excel at transforming visions into reality through outstanding
              craftsmanship and precise. attention to detail. with years
              of experience and a dedication to quanlity."
        ></Hero>
        <AboutUs></AboutUs>
        {/* our team */}
        <LastestTeam></LastestTeam>
      </main>
      <Footer></Footer>
    </>
  );
}
