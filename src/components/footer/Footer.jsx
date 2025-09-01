import React from 'react';
import './Footer.css'; // Assuming you have a CSS file for styling

function Footer() {
  return (
    <div className='footer'>
      <p>
        &copy; {new Date().getFullYear()} Edusity. All rights reserved.
      </p>
      <ul>
        <li>Terms of Service</li>
        <li>Privacy Policy</li>
      </ul>
    </div>
  );
}

export default Footer;

