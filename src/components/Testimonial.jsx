import React from 'react'
import client1 from '../images/testimonial/client1.png'
import '../css/responsive-style.css';
import '../css/style.css';
import '../css/form.css';

const Testimonial = () => {
  return (
    <>
    <section id="testimonial" className="testimonial_wrapper wrapper">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 text-center mb-5">
            <h3 className="text-black">Testi<span>monials</span></h3>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-xl-3 col-md-4 col-sm-6">
            <div className="card text-center">
              <img src={client1} alt="" className="img-fluid"/>
              <h4 className="pt-4 mb-0">Laraib <span>Rajpoot</span></h4>
              <p>CEO of Prime IT</p>
            </div>
          </div>
          <div className="card-text col-xl-9 col-md-8 col-sm-6 ps-md-4 pt-sm-0 pt-4">
            <h4>Awesome Work</h4>
            <p>"They really took my individual case to heart. Their team is helpful. They all work
              together in an impressive way to make sure that my needs were met I walked out Pain 
              free."</p>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default Testimonial
