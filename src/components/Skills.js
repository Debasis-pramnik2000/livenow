import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Skills = () => {
  const skills = [
    { name: "MongoDB", color: "success", value: 90 },
    { name: "Express.js", color: "dark", value: 85 },
    { name: "React", color: "info", value: 90 },
    { name: "Node.js", color: "success", value: 88 },
  ];

  return (
    <section id="skills" className="py-5 text-center">
      <div className="container">
        <h2 className="fw-bold mb-4">My Skills</h2>

        <div className="row justify-content-center">
          {skills.map((skill, index) => (
            <div key={index} className="col-md-6 col-sm-10 mb-4">

              <h5 className="text-start fw-bold">{skill.name}</h5>

              <div className="progress mb-3" style={{ height: "12px" }}>
                <div
                  className={`progress-bar bg-${skill.color}`}
                  role="progressbar"
                  style={{ width: `${skill.value}%` }}
                >
                  {skill.value}%
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
