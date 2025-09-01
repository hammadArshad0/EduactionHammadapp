import React from 'react';
import './Contact.css'; // Assuming you have a CSS file for styling
import contactImage from '../../assets/msg-icon.png'; // Replace with your actual image path
import emailImage from '../../assets/mail-icon.png'; // Replace with your actual image path
import phoneImage from '../../assets/phone-icon.png'; // Replace with your actual image path
import locationImage from '../../assets/location-icon.png'; // Replace with your actual image path
import whiteArrow from '../../assets/white-arrow.png'; // Replace with your actual image path


function Contact() {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "d419fae9-d73f-4467-b93b-abebf4e4db52");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };


    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send us a message <img src={contactImage} alt="Message Icon" /></h3>
                <p>
                    We’re here to listen, guide, and support you every step of the way.
                    Drop us a message anytime — we’ll respond with the care and attention you deserve.
                </p>

                <ul>
                    <li><img src={emailImage} alt="Email Icon" />hammadarhad481@gmail.com</li>
                    <li><img src={phoneImage} alt="Phone Icon" />+92 343 9319228</li>
                    <li><img src={locationImage} alt="Location Icon" />6th road Rawalpindi pakistan</li>
                </ul>
            </div>
            <div className="contact-col">

                <form onSubmit={onSubmit}>
                    <label>Your Name</label>
                    <input type="text" name="name" placeholder="Enter Your Name" required />

                    <label>Your Phone</label>
                    <input type="tel" name="phone" placeholder="Enter Your Phone" required />
                    
                    <label>Your Email</label>
                    <input type="email" name="email" placeholder="Enter Your Email" required />

                    <label>Your Message</label>
                    <textarea name="message" id="message" rows="6" placeholder="Enter Your Message" required></textarea>



                    <button type="submit" className="btn darkbtn">
                        Send Message <img src={whiteArrow} alt="Send Message" />
                    </button>
                </form>

                <span>{result}</span>
            </div>
        </div>
    );
}

export default Contact;