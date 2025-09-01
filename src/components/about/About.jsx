import React from 'react';
import './About.css'; // Assuming you have an About.css file for styling
import aboutImage from '../../assets/about.png'; // Assuming you have an image for the about section
import playicon from '../../assets/play-icon.png'; // Assuming you have an image for the about section
function About({ setVideoVisible }) {
    return (

        <div className="about " style={{ display: 'flex' }}>
            <div className="about-left">
                <img src={aboutImage} alt="About Us" className='about-image' />
                <img src={playicon} alt="Play Icon" className='play-icon' onClick={() => setVideoVisible(true)} />
            </div>
            <div className="about-right">
                <h3>ABOUT UNIVERSITY</h3>
                <h2>Nurturing Tomorrow's Leaders Today</h2>
                <p>
                    Our university delivers world-class education, blending academic excellence with real-world experience to prepare students for success.
                </p>
                <p>
                    In our diverse community, creativity and collaboration thrive, supported by expert faculty and modern facilities.
                </p>
                <p>
                    We inspire personal growth, leadership, and global citizenship—shaping tomorrow’s leaders today.
                </p>


                <button className="btn">Learn More <img src={playicon} alt="Play Icon" /></button>
            </div>
        </div>
    );
}


export default About;
