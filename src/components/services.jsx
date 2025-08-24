import React, { useEffect } from "react";
import AOS from "aos"; // Import AOS for animations
import "aos/dist/aos.css"; // Import AOS styles
import "./services.css"; // Import custom styles
import {
  FaShieldAlt,
  FaTools,
  FaUserMd,
  FaMobileAlt,
  FaHome,
  FaRegCalendarAlt,
  FaCamera,
  FaLock,
} from "react-icons/fa"; // React Icons

const Services = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration in ms
      once: true, // Animation occurs only once
    });
  }, []);

  const services = [
    {
      title: "Concierge and Front Desk Security Services",
      description:
        "Our concierge security services ensure your front desk is both welcoming and secure. Trained guards provide access management with a professional demeanor, enhancing your reputation.",
      icon: <FaShieldAlt />,
    },
    {
      title: "Construction Site Security Services",
      description:
        "Protect your investment with our construction site security. We provide vigilant guards to prevent theft and vandalism, ensuring uninterrupted progress.",
      icon: <FaTools />,
    },
    {
      title: "Healthcare & Medical Facility Security Services",
      description:
        "Maintain a safe environment in healthcare facilities with our trained guards. They handle emergencies, manage access, and ensure the safety of patients and staff.",
      icon: <FaUserMd />,
    },
    {
      title: "Mobile Security Patrol Services",
      description:
        "Our mobile patrols offer dynamic protection across locations, deterring crime with visible presence and quick response to incidents.",
      icon: <FaMobileAlt />,
    },
    {
      title: "Residential Security Guard Services",
      description:
        "Enhance the safety of your residential area with our guards who patrol regularly, manage access points, and provide quick responses to incidents.",
      icon: <FaHome />,
    },
    {
      title: "Event Security Services",
      description:
        "Ensure the success and safety of your event with our expert event security services. Our trained professionals handle crowd control, access points, and emergency responses to provide a seamless experience for your attendees.",
      icon: <FaRegCalendarAlt />,
    },
  ];

  const benefits = [
    {
      title: "Technical Security Surveys",
      description: "Our expert team provides thorough technical security assessments to safeguard your property.",
      icon: <FaShieldAlt />,
    },
    {
      title: "CCTV Systems Network",
      description: "Reliable CCTV networks to monitor and secure your premises around the clock.",
      icon: <FaCamera />,
    },
    {
      title: "Mobile Patrol Management",
      description: "Dynamic mobile patrol services for efficient security monitoring across large areas.",
      icon: <FaMobileAlt />,
    },
    {
      title: "Access Control Systems",
      description: "Advanced access control solutions to ensure only authorized personnel gain entry.",
      icon: <FaLock />,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-heading">
            Our Services<span className="underline"></span>
          </h1>
          <h2 className="hero-subheading">Professional Security Guard Services</h2>
          <p className="hero-description">
            We provide highly trained and professional security personnel for your
            safety and peace of mind. Our services ensure top-notch protection for
            businesses, events, and residential communities.
          </p>
        </div>
        <div className="hero-slider">
          <div className="slider-overlay"></div>
          <div className="slides">
            <div className="slide slide1"></div>
            <div className="slide slide2"></div>
            <div className="slide slide3"></div>
          </div>
        </div>
      </div>

      {/* Block 2 */}
      <div className="block2-container">
        <div className="block2-content">
          <div className="block2-text" data-aos="fade-right">
            <h2 className="block2-heading">
              <span>Our Expertise</span> & <strong>EXPERIENCE</strong>
            </h2>
            <div className="block2-underline"></div>
            <p className="block2-highlight">
              -: We have highly trained staff implementing security measures for{" "}
              <strong>Retail, Commercial, or Industrial Sites</strong>.
            </p>
            <p className="block2-description">
              Rediguard is a licensed and insured security service provider offering
              tailored solutions for your unique needs. Equipped with advanced tools,
              we ensure unmatched protection with visible deterrence and proactive risk
              management.
            </p>
          </div>
          <div className="block2-image" data-aos="fade-left">
            <img
              src="https://images.unsplash.com/photo-1583355518370-47ec8dac3fc3?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Security Guard"
            />
          </div>
        </div>
      </div>

      {/* Block 3 */}
      <div className="block3-container">
        <h2 className="block3-title" data-aos="fade-up">
          Our Security Services
        </h2>
        <div className="block3-cards">
          {services.map((service, index) => (
            <div
              className="card"
              data-aos="fade-up"
              data-aos-delay={`${index * 100}`}
              key={index}
            >
              <div className="card-icon">{service.icon}</div>
              <div className="card-content">
                <h3 className="card-title">{service.title}</h3>
                <div className="card-underline"></div>
                <p className="card-description">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Block 4 */}
      <div className="block4-container">
        <div className="block4-header" data-aos="fade-up">
          <p className="block4-subtitle">Take a Look At</p>
          <h2 className="block4-title">SERVICES BENEFITS</h2>
          <p className="block4-description">
            Our highly trained & qualified teams are available to implement security measures around any Retail, Commercial, or Industrial Site.
          </p>
        </div>
        <div className="block4-content">
          <div className="block4-items">
            {benefits.map((benefit, index) => (
              <div className="block4-item" key={index} data-aos="fade-up" data-aos-delay={`${index * 100}`}>
                <div className="block4-icon">{benefit.icon}</div>
                <h3 className="block4-item-title">{benefit.title}</h3>
                <p className="block4-item-description">{benefit.description}</p>
              </div>
            ))}
          </div>
          <div className="block4-center-icon" data-aos="zoom-in">
            <div className="center-icon">
              <FaShieldAlt size={60} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
