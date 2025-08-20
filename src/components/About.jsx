import React from 'react'
import aboutbanner1 from '../images/about/about-banner1.png';
import aboutimg2 from '../images/about/about-img2.png';
import '../css/responsive-style.css';
import '../css/style.css';
import '../css/form.css';


const About = () => {
  return (
    <>
    
  
    <section id="about" className="about_wrapper wrapper" >
      <div className="container">
        <h3>Abo<span>ut</span></h3>
        <div className="row">
          <div className="col-md-6 mb-mb-0 mb-5">
            
            <div className="position-relative">
              <img src={aboutbanner1} alt="" className="img-fluid"/>
              <img src={aboutimg2} alt="" className="about-animate"/>
            </div>
          </div>
          <div className="col-md-6 text-center text-md-start">
            <h2>Welcome To a Family</h2>
            <p>Welcome to our Family, where we are committed to providing exceptional dental
               care with a warm and welcoming smile. Our clinic is designed to cater to the dental needs 
               of your entire family, from kids to grandparents. At Smiley Family, we prioritize your oral
                health and ensure a positive and comfortable experience for every visit.</p>
                <div className="mt-5 card">
                  <div className="about-clinic">
                    <h4>1000+</h4>
                    <p>Happy Patients</p>
                  </div>
                  <div className="about-clinic">
                    <h4>800+</h4>
                    <p>Qualified Doctors</p>
                  </div>
                  <div className="about-clinic">
                    <h4>18+</h4>
                    <p>Years Experience</p>
                  </div>
                  <div className="about-clinic">
                    <h4>87+</h4>
                    <p>Dental Awards</p>
                  </div>
                  <span className="line-1"></span>
                  <span className="line-2"></span>
                </div>
          </div>
        </div>
      </div>
    </section>
      </>
  )
}

export default About
