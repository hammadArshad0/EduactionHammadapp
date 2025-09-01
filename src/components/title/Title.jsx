import React from 'react';
import './Title.css'; // Assuming you have a Title.css file for styling
const Title = ({ subTitle , title }) => {
  return (
    <div className="title">
      <p>
      {subTitle}
      </p>
      <h2>{title}</h2>
    </div>
  );
}

export default Title;
