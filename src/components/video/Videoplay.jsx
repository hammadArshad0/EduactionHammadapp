import React, { useRef } from 'react';
import './Videoplay.css';
import videoSrc from '../../assets/video.mp4';

const Videoplay = ({ isVideoVisible, setVideoVisible }) => {
  const videoRef = useRef(null);

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause(); // stop the video
      videoRef.current.currentTime = 0; // reset to start
    }
    setVideoVisible(false);
  };

  return (
    <div className={`video-player ${isVideoVisible ? 'show' : 'hide'}`}>
      {/* Close Button */}
      <span className="close-btn" onClick={handleClose}></span>

      <video ref={videoRef} src={videoSrc} autoPlay muted controls />
    </div>
  );
};

export default Videoplay;
