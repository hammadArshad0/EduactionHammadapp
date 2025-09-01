import React from 'react';
import darkarrow from '../../../assets/dark-arrow.png'; // Assuming you have an arrow image
import './Hero.css'; // Assuming you have a Hero.css file for styling
const Hero = () => {
  return (
    <div className="hero container">
   <div className="hero-text">
 <h1>We Ensure Better Education for a Better World</h1>
<p>
We believe quality learning is the key to a brighter future.  
Through innovative teaching and modern resources, we empower students to grow, lead, and inspire change.
</p>
<button className="btn">Explore more <img src={darkarrow} alt="" /></button>

   </div>
    </div>
  );
}

export default Hero;
