import React from "react";
import { FaCheckCircle, FaShieldAlt } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules"; // Correct import for Autoplay
import "swiper/css";
import "swiper/css/navigation";
import "./about.css";

const About = () => {
  const sliderData = [
    {
      title: "Premier Security Guard Services in Ontario",
      content:
        "At Rediguard Security Services, we provide highly trained security guards offering unmatched security for both residential and commercial properties.",
      imgSrc: "https://nyguards.com/wp-content/uploads/2023/08/Benefits-of-Hiring-a-Security-Guard-1536x1024.jpg",
    },
    {
      title: "Comprehensive Security Companies in Ontario",
      content:
        "We offer mobile patrols, private property parking enforcement, and tailored security solutions for diverse client needs.",
      imgSrc: "https://echelonprotectiveservices.com/wp-content/uploads/2024/03/What-are-the-5-Cs-for-Security-Guard.jpg",
    },
    {
      title: "Leading Toronto Security Company",
      content:
        "As one of the top 10 security companies, we specialize in private security, investigative services, and security guard services in Toronto.",
      imgSrc: "https://images.unsplash.com/photo-1576807100081-6e12175343c6?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Specialized Private Security in Toronto",
      content:
        "Our private security services include executive protection, private event security, and innovative solutions with advanced technologies.",
      imgSrc: "https://images.unsplash.com/photo-1618371690240-e0d46eead4b8?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Reliable Security Guard Agency",
      content:
        "We provide trained security personnel with a focus on both exceptional customer service and top-tier security measures.",
      imgSrc: "https://images.unsplash.com/photo-1485230405346-71acb9518d9c?q=80&w=1494&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-overlay">
          <h1>About Us</h1>
          <p>
            Providing top-notch security guard services in Toronto to ensure
            the safety and protection of your assets, personnel, and premises.
          </p>
        </div>
        <div className="about-wave">
          <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
            <path
              fill="#ffffff"
              fillOpacity="1"
              d="M0,160L40,186.7C80,213,160,267,240,266.7C320,267,400,213,480,202.7C560,192,640,224,720,245.3C800,267,880,277,960,256C1040,235,1120,181,1200,165.3C1280,149,1360,171,1400,181.3L1440,192L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
            ></path>
          </svg>
        </div>
      </div>

      {/* About Section */}
      <div className="about-section">
        <h1 className="about-heading">Who We Are</h1>
        <div className="about-content">
          <div className="about-card">
            <img
              src="https://images.unsplash.com/photo-1637145088610-8a2c526495fd?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Professional Security"
              className="about-image"
            />
            <div className="about-text">
              <h3 className="about-title">
                <FaCheckCircle /> Dedicated Professionals
              </h3>
              <ul className="about-list">
                <li>
                  <FaCheckCircle /> Offering comprehensive security guard
                  solutions tailored to meet diverse needs.
                </li>
                <li>
                  <FaCheckCircle /> Focused on safety, reliability, and customer
                  satisfaction.
                </li>
                <li>
                  <FaCheckCircle /> Ensuring peace of mind for clients through
                  our trained team.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <h1 className="about-heading">Why Choose Us</h1>
        <div className="about-content">
          <div className="about-card">
            <div className="about-text">
              <h3 className="about-title">
                <FaShieldAlt /> Unparalleled Protection
              </h3>
              <ul className="about-list">
                <li>
                  <FaShieldAlt /> Years of experience with advanced training
                  and latest technology.
                </li>
                <li>
                  <FaShieldAlt /> Providing event security, personal protection,
                  and property safeguarding.
                </li>
                <li>
                  <FaShieldAlt /> Committed to unparalleled protection for all
                  scenarios.
                </li>
                <li>
                  <FaShieldAlt /> Customized solutions for businesses and
                  individuals.
                </li>
                <li>
                  <FaShieldAlt /> 24/7 availability for emergency security
                  needs.
                </li>
                <li>
                  <FaShieldAlt /> Trusted by top clients for consistent and
                  reliable service.
                </li>
              </ul>
            </div>
            <img
              src="https://images.unsplash.com/photo-1618371690240-e0d46eead4b8?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Why Choose Us"
              className="about-image"
            />
          </div>
        </div>
      </div>

      {/* Slider Section */}
      <div className="about-slider">
        <h2 className="slider-heading">DExperience Unmatched Security Solutions</h2>
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          spaceBetween={30}
          className="swiper-container"
        >
          {sliderData.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="slider-content">
                <div className="slider-image">
                  <img src={slide.imgSrc} alt={slide.title} />
                </div>
                <div className="slider-text">
                  <h3 className="slider-title">
                    <FaShieldAlt /> {slide.title}
                  </h3>
                  <p>{slide.content}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default About;
