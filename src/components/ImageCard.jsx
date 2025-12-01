import React, { useState } from "react";

const ImageCard = ({ img, title, desc, onClick }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = (e) => {
    e.stopPropagation(); // prevents opening modal when clicking read more
    setExpanded(!expanded);
  };

  return (
    <div className="card" onClick={onClick}>

      {img ? (
        <img src={img} alt={title} className="card-image" />
      ) : (
        <div className="card-image-placeholder">No Image</div>
      )}

      <div className="card-content">
        <h3 className="card-title">{title}</h3>

        <p className={`card-description ${expanded ? "expanded" : "collapsed"}`}>
          {desc}
        </p>

        <button className="toggle-btn" onClick={toggleExpand}>
          {expanded ? "Read less ▲" : "Read more ▼"}
        </button>
      </div>
      
    </div>
  );
};

export default ImageCard;
