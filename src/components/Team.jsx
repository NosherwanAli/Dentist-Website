import React from 'react'
import team1 from '../images/team/team1.png' 
import team2 from '../images/team/team2.png'
import team3 from '../images/team/team3.png'
const Team = () => {
  return (
  <>

  <section id="team" className="team_wrapper wrapper">
      <div className="container">
        <div className="row">
          <div className="col-sm-12 text-center mb-5">
            <h3 className="text-black">Our <span>Dentist</span></h3>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 col-sm-6 md-6">
            <div className="card rounded-3">
              <div className="team-img">
                <img src={team1} alt="" className="fluid-img"/>
              </div>
              <div className="team-info pt-4 text-center">
                <h5>Shoaib <span>Bangash</span></h5>
                <p>Oral Surgen</p>
                <div className="social-network">
                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-google-plus-g"></i></a></li>
                    <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 md-6">
            <div className="card rounded-3">
              <div className="team-img">
                <img src={team3} alt="" className="fluid-img"/>
              </div>
              <div className="team-info pt-4 text-center">
                <h5>Laraib <span>Rajpoot</span></h5>
                <p>Oral Surgen</p>
                <div className="social-network">
                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-google-plus-g"></i></a></li>
                    <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6 md-6">
            <div className="card rounded-3">
              <div className="team-img">
                <img src={team2} alt="" className="fluid-img"/>
              </div>
              <div className="team-info pt-4 text-center">
                <h5>Faisal <span>Khan</span></h5>
                <p>Oral Surgen</p>
                <div className="social-network">
                    <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                    <li><a href="#"><i className="fab fa-google-plus-g"></i></a></li>
                    <li><a href="#"><i className="fab fa-instagram"></i></a></li>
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

export default Team
