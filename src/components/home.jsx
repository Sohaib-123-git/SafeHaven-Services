import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './home.css';
import AOS from 'aos';
import 'aos/dist/aos.css';  // Import AOS styles

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aboutUsIndex, setAboutUsIndex] = useState(0);
  const [hasReachedStats, setHasReachedStats] = useState(false);
  const [hasReachedWhyChoose, setHasReachedWhyChoose] = useState(false); // New state for "Why Choose Us"
  const statsRef = useRef(null);
  const whyChooseRef = useRef(null); // Ref for "Why Choose Us"
  const [stats, setStats] = useState({ clients: 0, guards: 0, locations: 0, years: 0 });

  const images = [
    { src: '/homepage1.jpg', text: 'Providing top-notch security services for your peace of mind.' },
    { src: '/homepage2.jpg', text: 'Our security experts are ready to serve you 24/7.' },
    { src: '/homepage3.jpg', text: 'Protecting your assets with the highest level of professionalism.' },
    { src: '/homepage4.webp', text: 'Reliable, trusted, and efficient security services tailored for you.' },
  ];
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Image changes every 5 seconds

    return () => clearInterval(interval);
  }, [images.length]);

  const aboutUsImages = [
    {
      src: '/aboutblock11.jpg',
      text: 'Welcome to SafeHaven Protection, your trusted partner in security solutions. We are dedicated to providing top-notch protection for your home, business, and assets. Our team of experienced professionals works tirelessly to ensure the safety and peace of mind of our clients. Whether it’s residential, commercial, or industrial security, we have the expertise to handle all your needs. '
    },
    {
      src: '/aboutblock22.jpg',
      text: 'At SafeHaven Protection, we specialize in providing tailored security services that are designed to meet the unique needs of our clients. Whether you need a comprehensive security plan for your business or specialized solutions for personal protection, we are here to help. Our services are customizable, and we work closely with each client to ensure they get exactly what they need. '
    },
    {
      src: '/aboutblock33.jpg',
      text: 'Protecting what matters most is what we do best at RediGuard. Our company is built on the foundation of trust and reliability, offering security services that you can depend on. From alarm systems to surveillance cameras and personal security, we provide comprehensive protection for your most valuable assets. Our team is made up of highly skilled professionals who are dedicated to ensuring your safety at all times.  '
    }
  ];
  

  const whyChooseUsContent = [
    { 
      title: 'Experienced Professionals', 
      description: 'Our team consists of highly trained and experienced security professionals dedicated to providing the best security solutions.',
      image: 'https://img.freepik.com/free-photo/security-guard-workspace_23-2150321641.jpg?t=st=1735909702~exp=1735913302~hmac=1a3c4dc1dfb19e873918abc8430b9491157f9002a8d23ab4bcb31e544162a660&w=740'  // Add an image for this option
    },
    { 
      title: 'Tailored Solutions', 
      description: 'We understand that each client has unique security needs, and we customize our services accordingly.',
      image: 'https://img.freepik.com/free-photo/security-guard-workspace_23-2150321691.jpg?t=st=1735910810~exp=1735914410~hmac=38bb5a0cdafbe7f48ef9e10762013c132450c80b236303c97ed0dd4d907772aa&w=740'  // Add an image for this option
    },
    { 
      title: '24/7 Availability', 
      description: 'We are available round the clock to ensure your security is never compromised.',
      image: 'https://img.freepik.com/free-photo/security-guard-workspace_23-2150321696.jpg?t=st=1735909598~exp=1735913198~hmac=e62c61e4482f7d6895b8e7c6288aef2fa8392d5b2f9d63ec9c199b7e15e91c3d&w=740'  // Add an image for this option
    },
    { 
      title: 'Proven Track Record', 
      description: 'We have successfully safeguarded numerous clients, earning their trust and satisfaction over the years.',
      image: 'https://img.freepik.com/free-photo/military-personnel-employing-army-satellite-reconnaissance-system_482257-89879.jpg?t=st=1735910936~exp=1735914536~hmac=517c5f081184408ec1633323dfe6910872935fe8f40ea1df29813bcaa100bf28&w=826'  // Add an image for this option
    },
  ];

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    const aboutInterval = setInterval(() => {
      setAboutUsIndex((prevIndex) => (prevIndex + 1) % aboutUsImages.length);
    }, 7000);

    return () => clearInterval(aboutInterval);
  }, [aboutUsImages.length]);

  useEffect(() => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    const startCounter = (counter) => {
      const target = +counter.getAttribute('data-target');
      const increment = target / speed;

      const updateCount = () => {
        const count = +counter.innerText;
        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 10);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    });

    counters.forEach((counter) => observer.observe(counter));
  }, []);

  const animateStats = () => {
    if (hasReachedStats) return;
    setHasReachedStats(true);
    const interval = setInterval(() => {
      setStats((prevStats) => ({
        clients: Math.min(prevStats.clients + 10, 200),
        guards: Math.min(prevStats.guards + 5, 100),
        locations: Math.min(prevStats.locations + 1, 50),
        years: Math.min(prevStats.years + 1, 25),
      }));
    }, 50);

    setTimeout(() => clearInterval(interval), 1000);
  };

  const animateWhyChoose = () => {
    if (hasReachedWhyChoose) return;
    setHasReachedWhyChoose(true);
    // Add any animation effects or logic you want for this section
  };

  useEffect(() => {
    const handleScroll = () => {
      if (statsRef.current && statsRef.current.getBoundingClientRect().top < window.innerHeight) {
        animateStats();
      }
      if (whyChooseRef.current && whyChooseRef.current.getBoundingClientRect().top < window.innerHeight) {
        animateWhyChoose();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // State to manage slider pause
  const [paused, setPaused] = useState(false);

  return (

  
  
    <div>
     {/* Hero Slider Section */}
<div className="hero-slider">
  <div className="slider-container">
    {images.map((image, index) => (
      <div
        key={index}
        className={`slide ${index === currentIndex ? 'active' : ''}`}
        style={{
          backgroundImage: `url(${image.src})`,
          opacity: index === currentIndex ? 1 : 0,
          transition: 'opacity 1s ease-in-out', // Transition for opacity
        }}
      >
        <div className={`slide-text ${index === currentIndex ? 'fade-in' : 'fade-out'}`}>
          <h1>{image.text}</h1>
          <Link to="/contact" className="contact-btn">Contact Us</Link>
        </div>
      </div>
    ))}
  </div>
</div>


      {/* Second Block - Scrolling Effect */}
      <div className="second-block">
        <div className="second-block-text">
          <h2>Contact Us Now for a Complimentary</h2>
          <p>"We provide comprehensive security services tailored to your needs..."</p>
          <div className="buttons">
            <Link to="/contact" className="contact-us-btn">Contact Us</Link>
          </div>
        </div>
        <div className="second-block-image">
          <img
            src="https://5.imimg.com/data5/SELLER/Default/2022/5/PE/ES/YR/76467662/guard-copy-jpg-1000x1000.jpg"
            alt="Security"
            className="responsive-image"
          />
        </div>
      </div>

      {/* Third Block - About Us with Slider */}
      <div className="about-us-block">
        <div className="about-us-slider">
          {aboutUsImages.map((image, index) => (
            <div
              key={index}
              className={`about-us-image ${index === aboutUsIndex ? 'active' : ''}`}
              style={{
                backgroundImage: `url(${image.src})`,
                opacity: index === aboutUsIndex ? 1 : 0,
                transition: 'opacity 1s ease-in-out',
              }}
            >
              <div className={`about-us-text ${index === aboutUsIndex ? 'fade-in' : 'fade-out'}`}>
                <h2>About Us</h2>
                <p>{aboutUsImages[aboutUsIndex].text}</p>
                <Link to="/about" className="learn-more-btn">Learn More</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Block */}
{/* Stats Counter Block */}
<section className="stats-block" data-aos="fade-up">
  <div className="stats-overlay"></div> {/* Overlay for text readability */}
  
  {/* Stats Content */}
  <div className="stats-content">
    <h2 className="stats-heading">Our Security Guard Services at a Glance</h2>
    <p className="stats-text">
      With years of experience and dedicated professionals, we ensure a safe and secure environment. Here are some key highlights of our services:
    </p>
    
    {/* Stats Container (4 containers in a single row) */}
    <div className="stats-container">
      <div className="stat-item">
        <h3 className="stat-number" data-target="5000">0</h3>
        <p className="stat-label">Hours of Patrol</p>
      </div>
      <div className="stat-item">
        <h3 className="stat-number" data-target="150">0</h3>
        <p className="stat-label">Incidents Handled</p>
      </div>
      <div className="stat-item">
        <h3 className="stat-number" data-target="200">0</h3>
        <p className="stat-label">Clients Secured</p>
      </div>
      <div className="stat-item">
        <h3 className="stat-number" data-target="10">0</h3>
        <p className="stat-label">Years of Service</p>
      </div>
    </div>
    
  </div>
</section>






<div className="services-block">
  <h2 className="services-title">Our Security Guard Services</h2>
  <p className="services-description">
    Expertly Trained Security Guards Dedicated to Your Safety and Security
    <br />
    Our security guard services are the cornerstone of Rediguard’s commitment to your safety and security. Each guard in our team is a testament to the high standards we uphold, having undergone rigorous training to excel in various security scenarios. From personal guard security to comprehensive security guarding services, we offer a wide range of solutions to ensure your safety.
  </p>

  <div className="services-list">
    <div className="service-item">
      <div className="service-image">
        <img
          src="https://img.freepik.com/free-photo/portrait-male-security-guard-having-lunch-break_23-2150368762.jpg?t=st=1735840054~exp=1735843654~hmac=e42b4178fa6e104db7c58e183c7f4a90995e70c8d6833efc40dbe6e132c29881&w=740"
          alt="Uniformed Security Guards"
        />
        <div className="overlay">
          <p className="service-title">Uniformed Security Guards</p>
        </div>
      </div>
      <p className="service-description">Protecting you with a highly trained, uniformed security team.</p>
    </div>

    <div className="service-item">
      <div className="service-image">
        <img
          src="https://media.istockphoto.com/id/1363750899/photo/security-guard-at-live-festivale-event.jpg?s=612x612&w=0&k=20&c=0v290Xyw-UohXmzgULhc-8U6cYxkJZseZ5Bcvl7le8A="
          alt="Mobile Patrol Security"
        />
        <div className="overlay">
          <p className="service-title">Mobile Patrol Security</p>
        </div>
      </div>
      <p className="service-description">Our mobile patrol team provides 24/7 coverage and protection.</p>
    </div>

    <div className="service-item">
      <div className="service-image">
        <img
          src="https://media.istockphoto.com/id/2154004990/photo/asian-man-police-and-arms-crossed-in-city-for-law-enforcement-protection-or-street-safety.jpg?s=612x612&w=0&k=20&c=0opLjttgANPuHdvU_CFF5dP3QSoKEch8XUhxr68F00Y="
          alt="Construction Site Security"
        />
        <div className="overlay">
          <p className="service-title">Construction Site Security</p>
        </div>
      </div>
      <p className="service-description">Ensuring the safety and security of construction sites at all times.</p>
    </div>

    <div className="service-item">
      <div className="service-image">
        <img
          src="https://img.freepik.com/free-photo/portrait-male-security-guard-with-radio-station_23-2150368729.jpg?t=st=1735840126~exp=1735843726~hmac=4be35ae80d611123a790ca648fbe7a7e1fef107050e722ab190540cb6bb87ec6&w=740"
          alt="Concierge & Front Desk Security"
        />
        <div className="overlay">
          <p className="service-title">Concierge & Front Desk Security</p>
        </div>
      </div>
      <p className="service-description">Offering a professional and welcoming security presence at your front desk.</p>
    </div>

    <div className="service-item">
      <div className="service-image">
        <img
          src="https://media.istockphoto.com/id/1618446911/photo/radio-man-and-a-security-guard-or-safety-officer-outdoor-on-a-city-road-for-communication.jpg?s=612x612&w=0&k=20&c=kEQBzw8KmJG4JRWlEWi04dwR651olCzW4k1MKsQaxyg="
          alt="Residential Security"
        />
        <div className="overlay">
          <p className="service-title">Residential Security</p>
        </div>
      </div>
      <p className="service-description">Providing peace of mind for residents through constant vigilance and proactive security.</p>
    </div>

    <div className="service-item">
      <div className="service-image">
        <img
          src="https://media.istockphoto.com/id/1473443408/photo/man-working-in-surveillance-room-and-looking-at-monitors.jpg?s=612x612&w=0&k=20&c=Iih2r_vdQDIPZkFil8PYuK8Px63f7U8xDJdqn0np4OY="
          alt="Parking Enforcement"
        />
        <div className="overlay">
          <p className="service-title">Parking Enforcement</p>
        </div>
      </div>
      <p className="service-description">Ensuring your parking lot is secure and properly managed at all times.</p>
    </div>
  </div>
</div>

{/* Why Choose Us Section */}
<section className="why-choose-us" ref={whyChooseRef}>
  <h2 className="section-title" data-aos="fade-up">Why Choose Us?</h2>
  <div className="why-choose-content">
    {whyChooseUsContent.map((item, index) => (
      <div 
        key={index} 
        className="why-choose-item" 
        data-aos="fade-up" 
        data-aos-delay={`${index * 200}`}
      >
        <div className="item-image-container">
          <img src={item.image} alt={item.title} className="item-image" />
        </div>
        <div className="item-info">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      </div>
    ))}
  </div>
  
  {/* Button to link to Services page */}
  <div className="button-container" data-aos="fade-up" data-aos-delay="600">
    <Link to="/services" className="btn btn-primary">Explore Our Services</Link>
  </div>
</section>


<section className="contact-us">
  <div className="contact-container">
    {/* Contact Header */}
    <div className="contact-header" data-aos="fade-up">
      <h2>Have Questions?</h2>
      <h3>Get in Touch!</h3>
    </div>

    {/* Contact Form */}
    <div className="contact-form-container" data-aos="fade-up" data-aos-delay="200">
      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" placeholder="Your Name" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" placeholder="Your Email" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input type="tel" id="phone" placeholder="Your Phone Number" />
        </div>
        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <input type="text" id="subject" placeholder="Subject" required />
        </div>
        <div className="form-group">
          <label htmlFor="message">How can we help you?</label>
          <textarea id="message" placeholder="Your Message" required></textarea>
        </div>

        <div className="button-container">
          <button type="submit" className="btn submit-btn">Submit</button>
          <button className="btn learn-more-btn">Learn More</button>
        </div>
      </form>
    </div>

    {/* Map Container */}
    <div className="map-container">
    <iframe
  title="location-map"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.218257043913!2d73.065314575337!3d33.65135097334225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df952f64c7ae4d%3A0x9a1c7a3b0c2b3b3f!2sI-14%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
  width="100%"
  height="400"
  frameBorder="0"
  style={{ border: '0' }} // Use camelCase for style properties
  allowFullScreen=""
  aria-hidden="false"
  tabIndex="0"
/>


    </div>
  </div>
</section>


</div>




  );
};

export default Home;
