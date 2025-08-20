import React from 'react'
import womanbrush from '../images/top-banner-img/woman-brush.png'
import doctor from '../images/top-banner-img/doctor.png'  
import topRightImg from '../images/top-banner-img/top-right-img-1.png'
import appointmentIcon from '../images/top-banner-img/Appointment-icon.png'
import emergencyIcon from '../images/top-banner-img/Emergency-icon.png'
import serviceIcon from '../images/top-banner-img/7-Service-icon.png'
import '../css/responsive-style.css';
import '../css/style.css';
import '../css/form.css';


const Banner = () => {
  return (
   <>
   <section id="home" className="home">
      <div className="banner_wrapper wrapper">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 order-md-1 order-2">
              <h3 id='three'>Better Life Through</h3>
              <h1 id='one'>Better Dentistry</h1>
              <p>Join us a fun and friendly dental environment. Our professional are working so har 
                to see smile on your face that you deserve! We are dedicated about  duties.
              </p>
              <a href="#" className="main-btn mt-4 fill-btn">Appointment</a>
              <a href="#" className="main-btn mt-4 ms-3">Learn More</a>
            </div>

            <div className="col-md-6 order-md-2 order-1 mb-md-0 mb-5">
              <div className="top-right-sec">
                <div className="animate-img">
                  <img className="aimg1" src={womanbrush} alt=""/>
                  <img className="aimg2" src={doctor} alt=""/>
                </div>
                <img className="img-fluid ms-xl-5" src={topRightImg} alt=""/>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wrapper pb-0">
        <div className="container">
          <div className="row">
            <div className="col-md-4 col-sm-6 mb-4">
              <div className="card text-center">
                <div className="icon-box">
                  <img src={appointmentIcon} alt=""/>
                </div>
                <div>
                  <h4>Easy Appointment</h4>
                  <p>Making an appointment with our friendly dentist is as easy as a smile! Start by reaching out to our dental clinic, 
                    where our welcoming staff will greet you with warmth and enthusiasm. You can contact us either by phone or through our
                    user-friendly website.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-6 mb-4">
              <div className="card text-center">
                <div className="icon-box">
                  <img src={emergencyIcon} alt=""/>
                </div>
                <div>
                  <h4>Emergency Services</h4>
                  <p>At our dental clinic, we understand that dental emergencies can happen when you least expect them. That's why we are proud
                     to offer dedicated emergency services to provide prompt and compassionate care when you need it the most.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 col-sm-6 mb-4">
              <div className="card text-center">
                <div className="icon-box">
                  <img src={serviceIcon} alt=""/>
                </div>
                <div>
                  <h4>24/7 Services</h4>
                  <p>Welcome to our dental clinic, where your oral health is our top priority, day and night. We understand that dental emergencies
                     can happen at any time, and that's why we are here to provide round-the-clock dental care to address your urgent needs. </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
   </>
  )
}

export default Banner
