import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS styles
import './recruitment.css'; // Custom CSS for Recruitment Page

const Recruitment = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in ms
      once: true, // Animations occur only once
    });
  }, []);

  return (
    <div>
      {/* Block 1 */}
      <div className="recruitment-container">
        <div className="recruitment-content" data-aos="fade-up">
          <h1 className="recruitment-heading">
            Join <span className="highlight">Our Team</span>
          </h1>
          <p className="recruitment-subheading">
            Become part of a team dedicated to excellence and professionalism. We are looking for talented security professionals like you.
          </p>
          <p className="recruitment-description">
            Our company offers an environment where your skills and dedication are valued. We provide top-tier training, competitive benefits, and the opportunity to grow in your career. Apply today and secure your future with us!
          </p>
          <a href="#apply" className="apply-button" data-aos="zoom-in">
            Apply Now
          </a>
        </div>
        <div className="recruitment-image" data-aos="fade-left">
          <img
            src="https://images.pexels.com/photos/327540/pexels-photo-327540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
            alt="Recruitment Security"
          />
        </div>
      </div>

      {/* Block 2 */}
      <div className="form-container" id="apply" data-aos="fade-up">
        <h2 className="form-heading">WE ARE HIRING</h2>
        <p className="form-subheading">Apply Today!</p>
        <form className="recruitment-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="firstName">Name</label>
              <input type="text" id="firstName" placeholder="First Name" />
            </div>
            <div className="form-group">
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" placeholder="Last Name" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Email" />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input type="text" id="phone" placeholder="Phone Number" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city">City</label>
              <input type="text" id="city" placeholder="City" />
            </div>
            <div className="form-group">
              <label htmlFor="license">Ontario Security Guard License</label>
              <input type="text" id="license" placeholder="License Number" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" placeholder="Write your message"></textarea>
          </div>
          <button type="submit" className="form-submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Recruitment;
