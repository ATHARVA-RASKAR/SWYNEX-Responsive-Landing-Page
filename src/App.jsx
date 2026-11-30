import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Footer from './components/Footer';
import Testimonials from './components/Testimonials';
import Dashboard from "./components/Dashboard";
import NotificationBar from "./components/NotificationBar";
import ContactSection from "./components/ContactSection";
import ThemeToggle from "./components/ThemeToggle";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  const [dark,setDark] =useState(false);

  useEffect(()=>{
    AOS.init({
      duration:1000,
      once:true,
    })
  },[])

  return (
    <div
      className={
      dark
      ? "dark-mode"
      : ""
      }
      >
      <Navbar />
      <ThemeToggle
        dark={dark}
        setDark={setDark}
      />
      <Hero />
      <Dashboard/>
      <Features />
      <About />
      <NotificationBar/>
      <Testimonials />
      <ContactSection/>
      <Footer />
    </div>
  )
}

export default App