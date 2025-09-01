import React from 'react';
import './Testimonal.css';
import nexticon from '../../assets/next-icon.png';
import backicon from '../../assets/back-icon.png';
import user5 from '../../assets/hamad.jpg';
import user2 from '../../assets/hamza.jpg';
import user3 from '../../assets/ahstim1.jpg';
import user4 from '../../assets/11111ozair.jpg';
import user1 from '../../assets/hami.jpg';
import user6 from '../../assets/jjjjw.jpg';

import { useRef } from 'react';

function Testimonal() {
    const slider = useRef();
  const current = useRef(0);
  const totalSlides = 4; // adjust if you change slides
  const step = 100 / totalSlides; // each slide width in %

  const handleNext = () => {
    if (current.current < totalSlides - 1) {
      current.current++;
      slider.current.style.transform = `translateX(-${current.current * step}%)`;
    }
  };

  const handleBack = () => {
    if (current.current > 0) {
      current.current--;
      slider.current.style.transform = `translateX(-${current.current * step}%)`;
    }
  };

    return (
        <div className='testimonal'>
            <img src={nexticon} alt="" className='nextbtn' onClick={handleNext} />
            <img src={backicon} alt="" className='backbtn' onClick={handleBack} />
            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user1} alt="Hammad" />
                                <div>
                                    <h3>Hammad</h3>
                                    <span>Web Developer</span>
                                </div>
                            </div>
                            <p>
                                Passionate about building modern, responsive websites
                                with a focus on performance and great
                                user experience.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user2} alt="Hamza" />
                                <div>
                                    <h3>Hamza</h3>
                                    <span>Backend Developer</span>
                                </div>
                            </div>
                            <p>
                                Specializes in creating secure and scalable server-side
                                systems, ensuring smooth data flow and reliable
                                application performance.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user3} alt="Ahtisham" />
                                <div>
                                    <h3>Ahtisham</h3>
                                    <span>Frontend Developer</span>
                                </div>
                            </div>
                            <p>
                                Expert in crafting interactive, visually appealing user
                                interfaces that are both functional and aesthetically
                                engaging.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user4} alt="Ozair" />
                                <div>
                                    <h3>Ozair</h3>
                                    <span>Android Developer</span>
                                </div>
                            </div>
                            <p>
                                Designs and develops innovative Android applications
                                with smooth performance, and a
                                focus on user satisfaction.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user5} alt="Hammad" />
                                <div>
                                    <h3>Hammad</h3>
                                    <span>Frontend  Developer</span>
                                </div>
                            </div>
                            <p>
                                Passionate about building modern, responsive websites
                                with a focus on performance and great
                                user experience.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user6} alt="Hamza" />
                                <div>
                                    <h3>Jawad</h3>
                                    <span>Backend Developer</span>
                                </div>
                            </div>
                            <p>
                                Specializes in creating secure and scalable server-side
                                systems, ensuring smooth data flow and reliable
                                application performance.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user2} alt="Ahtisham" />
                                <div>
                                    <h3>Hamza</h3>
                                    <span>Frontend Developer</span>
                                </div>
                            </div>
                            <p>
                                Expert in crafting interactive, visually appealing user
                                interfaces that are both functional and aesthetically
                                engaging.
                            </p>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="userinfo">
                                <img src={user3} alt="Ozair" />
                                <div>
                                    <h3>Ahtisham</h3>
                                    <span>Web Developer</span>
                                </div>
                            </div>
                            <p>
                                Designs and develops innovative Android applications
                                with smooth performance, and a
                                focus on user satisfaction.
                            </p>
                        </div>
                    </li>

                </ul>


            </div>

        </div>
    );
}

export default Testimonal;
