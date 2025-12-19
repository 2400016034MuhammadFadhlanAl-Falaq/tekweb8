import React from "react";
import Navbar from "../components/navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Skills from "../components/Skills"
import Project from "../components/Project"
import Footer from "../components/Footer"
import Contact from "../components/Contact";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Project />
      <Footer />
      <Contact/>
    </>
  )
}
