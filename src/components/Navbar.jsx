import React from 'react'
import logo from '../images/logo.png'
import '../css/style.css'
import '../css/responsive-style.css'
import Login from './Login'
import { Link, useNavigate } from 'react-router-dom'



const Navbar = () => {
  const navigate = useNavigate();

    const handleLogout = () => {
    localStorage.removeItem("loggedInUser"); // clear session
    navigate("/login"); // redirect to login page
  };

  return (
    <>
  <header className="header_wrapper">
        <nav className="navbar navbar-expand-lg">
            <div className="container">
              <a className="navbar-brand" href="#">
                <img src={logo} className="img-fluid"/>
              </a>
              <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
               {/* <!-- <span className="navbar-toggler-icon"></span>--> */}
               <div className="navbar-toggler-icon"></div>
              </button>
              <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                <ul className="navbar-nav menu-navbar-nav">
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="#home">Home</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#about">About</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#services">Services</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#team">Team</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#gallery">Gallery</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#testimonial">Testimonial</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="#blog">Blog</a>
                  </li>
                  <li className="nav-item mt-3 mt-lg-0">
                    <a className="nav-link" href="#contact">Contact</a>
                  </li>
                </ul>
                  <button onClick={handleLogout} className="btn btn-danger ms-3">Logout</button>
              </div>
            </div>
          </nav>
    </header>

    </>  
    )
}

export default Navbar
