import React from "react";
import "./SkillCard.scss";

const SkillCard = ({ name, level, img }) => {
  return (
    <div className="skill-card">
      <img src={img} alt={name} className="skill-icon" />
      <h4 className="skill-name">{name}</h4>
      <p className="skill-level">{level}</p>
    </div>
  );
};

export default SkillCard;
