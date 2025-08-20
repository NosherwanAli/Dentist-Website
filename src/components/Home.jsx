import React from 'react'
import Navbar from '../components/Navbar';
import AppointmentForm from '../components/AppointmentForm';
import Banner from '../components/Banner';
import Services from '../components/Services';
import Team from '../components/Team';
import Gallery from '../components/Gallery';
import Testimonial from '../components/Testimonial';
import Blog from '../components/Blog';
import Contact from '../components/Contact';
import About from '../components/About';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
       <Navbar />
      <Banner />
      <About />
      <Services />
      <Team />
      <Gallery /> 
      <Testimonial />
      <AppointmentForm />
      <Blog />
      <Contact />
      <Footer />
    </>
  )
}

export default Home
