import React from 'react'
import blog1 from '../images/blog/1.jpg'
import blog2 from '../images/blog/2.jpg'  
import blog3 from '../images/blog/3.jpg'
import '../css/responsive-style.css';
import '../css/style.css';
import '../css/form.css';
const Blog = () => {
  return (
   <>
   <section id="blog" className="blog_wrapper wrapper">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 text-center mb-5">
            <h3 className="text-black">Latest <span>Blog</span></h3>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card p-0 border-0 rounded-0">
              <img src={blog1} alt=""/>
              <div className="blog-content">
                <h5 className="text-white mb-4"> Dental Insurance With Benefits</h5>
                <h6 className="text-white">By <span>Admin</span> - August 1, 2023</h6>
                <p className="mt-2 text-white">Your oral health is our priority, and we strive to create a welcoming
                   and comfortable environment for all our patients.
                    Thank you for choosing our dental practice, and we eagerly await the
                    opportunity to assist you!</p>
                    <a href="#" className="main-btn mt-2">Read More..</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card p-0 border-0 rounded-0">
              <img src={blog2} alt=""/>
              <div className="blog-content">
                <h5 className="text-white mb-4"> Dental Insurance With Benefits</h5>
                <h6 className="text-white">By <span>Admin</span> - August 1, 2023</h6>
                <p className="mt-2 text-white">Your oral health is our priority, and we strive to create a welcoming
                   and comfortable environment for all our patients.
                    Thank you for choosing our dental practice, and we eagerly await the
                    opportunity to assist you!</p>
                    <a href="#" className="main-btn mt-2">Read More..</a>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 mb-4">
            <div className="card p-0 border-0 rounded-0">
              <img src={blog3} alt=""/>
              <div className="blog-content">
                <h5 className="text-white mb-4"> Dental Insurance With Benefits</h5>
                <h6 className="text-white">By <span>Admin</span> - August 1, 2023</h6>
                <p className="mt-2 text-white">Your oral health is our priority, and we strive to create a welcoming
                   and comfortable environment for all our patients.
                    Thank you for choosing our dental practice, and we eagerly await the
                    opportunity to assist you!</p>
                    <a href="#" className="main-btn mt-2">Read More..</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
   </>
  )
}

export default Blog
