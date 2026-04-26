import React from "react";
import { Link } from "react-router-dom";

function ProjectCard(props) {
  const { id, title, excerpt, imageUrl, externalUrl } = props.project;
  return (
    <div className="card shadow h-100 project-card">
      <img className="card-img-top" src={imageUrl} alt={title} />
      <div className="card-body">
        <h4 className="card-title">{title}</h4>
        <p className="card-text">{excerpt}</p>
        {externalUrl ? (
          <a href={externalUrl} target="_blank" rel="noreferrer" className="stretched-link"></a>
        ) : (
          <Link to={`/project/${id}`} className="stretched-link"></Link>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
