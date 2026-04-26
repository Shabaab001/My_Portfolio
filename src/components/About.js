import React from "react";

function About() {
  return (
    <div className="bg-light my-5" id="about">
      <div className="container text-center py-5">
        <h1 className="text-center font-weight-light">
          <span className="text-info">About</span> me
        </h1>
        <div className="lead">
          I can develop the front and the back of an app
        </div>
        <div className="row">
          <div className="col-12 col-md-6 px-5 pt-5">
            <h5>What I can do?</h5>
            <p className="text-center">
               I specialize in building robust software solutions. I am deeply passionate about solving complex problems and delivering high-quality products.
            </p>
          </div>
          <div className="col-12 col-md-6 px-5 pt-5">
            <h5>What am I doing currently?</h5>
            <p className="text-center">
               I am currently working as a Software Developer at BNY, actively seeking out opportunities to upskill in an ever-evolving tech landscape.
            </p>
          </div>
          <div className="col-12 col-md-6 px-5 pt-5">
            <h5>What do I believe in?</h5>
            <p className="text-center">
               Great software is built through collaboration and continuous learning. I value strong teamwork and view constructive feedback as a catalyst for growth.
            </p>
          </div>
          <div className="col-12 col-md-6 px-5 pt-5">
            <h5>How I can help you?</h5>
            <p className="text-center">
               By combining technical proficiency with a relentless work ethic, I am ready to turn your ambitious concepts into polished, impactful realities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
