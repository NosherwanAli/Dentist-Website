import React from 'react'
import svg from '../images/services/1.svg'
import svg2 from '../images/services/2.svg'
import svg3 from '../images/services/3.svg'
import svg4 from '../images/services/4.svg'
import svg5 from '../images/services/5.svg'
import svg6 from '../images/services/6.svg' 
import '../css/responsive-style.css';
import '../css/style.css';


const Services = () => {
  return (
  <>
  <section id="services" className="services services_wrapper wrapper">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 text-center mb-5">
            <h3 id='three'>Our <span>Services</span></h3>
          </div>
        </div> 
        <div className="row">
          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card">
              <div className="icon-box">
                <img src={svg} alt=""/>
              </div>
              <div>
                <h4>Complete Dentistry</h4>
                <p>omplete Dentistry perform routine dental check-ups which include a comprehensive
                examination of the teeth, gums, and oral tissues.</p>
                <a href="#" className="main-btn mt-4"> Read More..</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card">
              <div className="icon-box">
                <img src={svg2} alt=""/>
              </div>
              <div>
                <h4>Dental Selants</h4>
                <p>Dental sealants perform routine dental check-ups which include a comprehensive
                  examination of the teeth, gums, and oral tissues.</p>
                  <a href="#" className="main-btn mt-4"> Read More..</a>
              </div>      
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card">
              <div className="icon-box">
                <img src={svg3} alt=""/>
              </div>
              <div>
                <h4>Dental Dictionary</h4>
                <p>Dental Dictionary perform routine dental check-ups which include a comprehensive
                examination of the teeth, gums, and oral tissues.</p>
                <a href="#" className="main-btn mt-4"> Read More..</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card">
              <div className="icon-box">
                <img src={svg4} alt=""/>
              </div>
              <div>
                <h4>Dental Implants</h4>
                <p>Dental Implants perform routine dental check-ups which include a comprehensive
                examination of the teeth, gums, and oral tissues.</p>
                <a href="#" className="main-btn mt-4"> Read More..</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card">
              <div className="icon-box">
                <img src={svg5} alt=""/>
              </div>
              <div>
                <h4>Oral Surgery</h4>
                <p>Oral Surgery perform routine dental check-ups which include a comprehensive
                examination of the teeth, gums, and oral tissues.</p>
                <a href="#" className="main-btn mt-4"> Read More..</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card">
              <div className="icon-box">
                <img src={svg6} alt=""/>
              </div>
              <div>
                <h4>General Dentistry</h4>
                <p>General dentists perform routine dental check-ups which include a comprehensive
                   examination of the teeth, gums, and oral tissues.</p>
                  <a href="#" className="main-btn mt-4">Read More..</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
  </>
  )
}

export default Services
