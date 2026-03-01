import React from "react";

const ProfileCard = ({ name, age, profession }) => {
  return (
    <div className="box">
      <label>{name}</label>
      <p>{age}</p>
      <p>{profession}</p>
    </div>
  );
};

export default ProfileCard;
