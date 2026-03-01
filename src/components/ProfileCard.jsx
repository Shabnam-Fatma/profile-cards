import React from "react";

const ProfileCard = ({ name, age, profession, children }) => {
  console.log(children)
  return (
    <div className="box">
      <label>Name: {name}</label>
      <p>Age: {age}</p>
      <p>Profession: {profession}</p>
      {children}
    </div>
  );
};

export default ProfileCard;
