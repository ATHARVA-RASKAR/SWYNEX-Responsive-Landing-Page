import './App.css'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Footer from './components/Footer';
import TaskSection from './components/TaskSection';
import Testimonials from './components/Testimonials';

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(()=>{
    AOS.init({
      duration:1000,
      once:true,
    })
  },[])

  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <TaskSection />
      <About />
      <Testimonials />
      <Footer />
    </>
  )
}

export default App
