import React from 'react'
import one from '../images/gallery/1.jpg'
import two from '../images/gallery/2.jpg'
import three from '../images/gallery/3.jpg'
import four from '../images/gallery/4.jpg'
import five from '../images/gallery/5.jpg'
import bg from '../images/gallery/gallery-background.png'  
import '../css/responsive-style.css';
import '../css/style.css';
import '../css/form.css';
const Gallery = () => {
  return (
    <>
    <section id="gallery" className="gallery_wrapper wrapper">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 text-center mb-5">
            <h3 id='three'>Our <span>Gallery</span></h3>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 col-sm-6 mb-4">
            <img src={one} alt="" className="w-100 h-100"/>
          </div>
          <div className="col-md-4 col-sm-6 mb-4">
            <img src={two} alt="" className="w-100 h-100"/>
          </div>
          <div className="col-md-4 col-sm-6 mb-4">
            <img src={three} alt="" className="w-100 h-100"/>
          </div>
          <div className="col-md-4 col-sm-6 mb-4">
            <img src={five} alt="" className="w-100 h-100"/>
          </div>
          <div className="col-md-8 col-sm-6 mb-4">
            <img src={four} alt="" className="w-100 h-100"/>
          </div>
        </div>
       
      </div>
    </section>

    </>
  )
}

export default Gallery
