import React from 'react'
import '../css/responsive-style.css';
import '../css/style.css';
import '../css/form.css';

const Footer = () => {
  return (
    <>
    <section id="contact" className="footer_wrapper wrapper">
      <div className="container pb-3">
        <div className="row">
          <div className="col-lg-3 col-md-6 mb-5">
            <h5>Clinic <span>Location</span></h5>
            <p className="ps-0">10th Floor State Life Building, <span>Peshawar Pakistan</span></p>
              <div className="contact-info">
                <ul className="list-unstyled">
                  <li><a href="#"><i className="fa fa-home me-3"></i> Gulbahar No#03 <span> Pakistan</span></a></li>
                  <li><a href="#"><i className="fa fa-phone me-3"></i>+9210918-19</a></li>
                  <li><a href="#"><i className="fa fa-envelope me-3"></i>info@example.com</a></li>
                </ul>
              </div>
          </div>
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>More Links</h5>
            <ul className="link-widget p-0">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Office</a></li>
              <li><a href="#">Delivery</a></li>
              <li><a href="#">Our Store</a></li>
              <li><a href="#">Guarantee</a></li>
              <li><a href="#">Buy Gift Card</a></li>
              <li><a href="#">Return Policy</a></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h5>More Links</h5>
            <ul className="link-widget p-0">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Office</a></li>
              <li><a href="#">Delivery</a></li>
              <li><a href="#">Our Store</a></li>
              <li><a href="#">Guarantee</a></li>
              <li><a href="#">Buy Gift Card</a></li>
              <li><a href="#">Return Policy</a></li>
            </ul>
          </div>

          
          <div className="col-lg-3 col-md-6 mb-4">
            <h5>News <span>Letter</span></h5>
            <div className="form-group mb-4">
              <input type="email" id='input' className="form-control bg-transparent sub" placeholder="Enter Your Email" required />
              <button type="submit" className="main-btn submit rounded-2 mt-3 border-white text-white">Subscribe</button>
            </div>
            <h5>Stay <span>Conntect</span></h5>
            <ul className="social-network d-flex align-items-center p-0">
              <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
              <li><a href="#"><i className="fab fa-twitter"></i></a></li>
              <li><a href="#"><i className="fab fa-google-plus-g"></i></a></li>
              <li><a href="#"><i className="fab fa-instagram"></i></a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container-fluid copyright-section">
        <p className="justify-content-center">CopyRight &copy;<a  id='den' href="#"> <span>Dentist</span></a> All Rights Reserved</p>
      </div>
    </section>
    </>
  )
}

export default Footer
