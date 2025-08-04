import React from 'react';
import './ProfileCard.css';

const ProfileCard = (props) => {
  return (
    <div className="profile-card">
      <img 
        src={props.image} 
        alt={`${props.name}'s profile`}
        className="profile-image"
      />
      <div className="profile-info">
        <h2 className="profile-name">{props.name}</h2>
        <h4 className="profile-title">{props.title}</h4>
        <p className="profile-bio">{props.bio}</p>
      </div>
    </div>
  );
};

export default ProfileCard;