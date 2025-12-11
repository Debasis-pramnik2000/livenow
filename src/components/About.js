import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import profileImg from './assets/Debasis.png';

const About = () => {
  return (
    <section 
      id="about" 
      className="py-5 text-white"
      style={{ backgroundColor: "#0A1A2F" }}   // Best Modern Background
    >
      <div className="container text-center">

        <h2 className="fw-bold mb-4">About Me</h2>

        <div className="row justify-content-center">
          <div className="col-md-8">

            {/* PROFILE IMAGE */}
            <img
              src={profileImg}
              alt="Debasis Pramanik"
              className="rounded-circle shadow mb-3"
              width="150"
              height="150"
            />

            <h4 className="mb-3">Debasis Pramanik</h4>

            {/* ABOUT TEXT */}
            <p className="text-white-75">
              Hello! I’m <b>Debasis Pramanik</b>, an aspiring  
              <b> MERN Stack Developer</b> passionate about building modern,  
              responsive, and user-friendly full-stack web applications using  
              <b> React, Node.js, Express</b> and <b>MongoDB</b>.
            </p>

            {/* EDUCATION SECTION */}
            <h5 className="fw-bold mt-4">Educational Background</h5>

            <div 
              className="text-start mx-auto mt-4 p-4 rounded shadow"
              style={{ 
                background: "rgba(255,255,255,0.08)", 
                maxWidth: "550px",
                backdropFilter: "blur(5px)"
              }}
            >

              {/* Madhyamik */}
              <div className="mb-3">
                <h6 className="fw-bold">
                  📘 Madhyamik (2021)
                </h6>
                <p className="mb-0">
                  Masinghaberh Beanishree Vidyanikatan  
                  <br /> Percentage: <b>78.2%</b> (WBBSE)
                </p>
              </div>

              {/* HS */}
              <div className="mb-3">
                <h6 className="fw-bold">
                  🎓 Higher Secondary (2023)
                </h6>
                <p className="mb-0">
                  Sonachura K.C.A Milan Vidyamandir  
                  <br /> Percentage: <b>78.8%</b> (WBCHSE)
                </p>
              </div>

              {/* BCA */}
              <div>
                <h6 className="fw-bold">
                  💻 Bachelor of Computer Applications (BCA)
                </h6>
                <p className="mb-0">
                TIMT, under MAKAUT  
                  <br /><b>Currently Pursuing</b>
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;