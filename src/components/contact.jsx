import React from 'react';
import './contact.css';

const Contact = () => {
  // Email handler function
  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = 'stacknova.services@gmail.com';
    const subject = 'Inquiry from Website';
    const body = 'Hello, I would like to get more information about your services.';
    
    // Try to open default email client
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Fallback: copy email to clipboard
    setTimeout(() => {
      navigator.clipboard.writeText(email).then(() => {
        alert('Email address copied to clipboard: ' + email);
      }).catch(err => {
        console.error('Could not copy text: ', err);
      });
    }, 500);
  };

  return (
    <>
      {/* Block 1: Contact Header */}
      <div className="contact-section">
        <div className="overlay"></div>
        <div className="contact-header">
          <h1 className="heading">Get in Touch</h1>
          <p className="subheading">We would love to hear from you. Feel free to reach out!</p>
        </div>
      </div>

      {/* Block 2: Info and Map Section */}
      <div className="info-map-section">
        {/* Info Container */}
        <div className="info-box">
          <h3>Get In Touch</h3>
          <ul className="info-details">
            <li>
              <i className="icon">📍</i> i14, Islamabad
            </li>
            <li>
              <a href="tel:+923435027028" className="contact-link">
                <i className="icon">📞</i> +92 3435027028
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className="contact-link" 
                onClick={handleEmailClick}
              >
                <i className="icon">✉️</i> stacknova.services@gmail.com
              </a>
            </li>
            <li>
              <a 
                href="https://wa.me/923435027028" 
                className="contact-link" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <i className="icon">💬</i> WhatsApp
              </a>
            </li>
            <li>
              <a 
                href="https://stack-nova.onrender.com" 
                className="contact-link" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <i className="icon">🌐</i> StackNova Website
              </a>
            </li>
          </ul>
          <div className="map-box">
            <iframe
              title="location-map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.218257043913!2d73.065314575337!3d33.65135097334225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df952f64c7ae4d%3A0x9a1c7a3b0c2b3b3f!2sI-14%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Form Container */}
        <div className="form-box">
          <h2 className="form-title">Send us a message</h2>
          <form className="form-layout">
            <div className="form-group-box">
              <label htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" placeholder="Your First Name" required />
            </div>
            <div className="form-group-box">
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" placeholder="Your Last Name" required />
            </div>
            <div className="form-group-box">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Your Email" required />
            </div>
            <div className="form-group-box">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" placeholder="Subject" />
            </div>
            <div className="form-group-box">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="Your Message"></textarea>
            </div>
            <button type="submit" className="form-submit-button">Submit</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Contact;