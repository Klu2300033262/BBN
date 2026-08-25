import React, { useEffect, useRef, useState } from 'react';
import './home.css';
import homeVideo from './images/bbn-home1.mp4';
import f1 from './images/home1.png';
import f2 from './images/home2.png';
import f3 from './images/home3.png';


const Home = () => {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const countersRef = useRef(null);
  const [members, setMembers] = useState(0);
  const [events, setEvents] = useState(0);
  const [resources, setResources] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          setStarted(true);

          const animateCounter = (setCounter, target) => {
            let current = 0;
            let speed = Math.ceil(target / 50);
            const updateCounter = () => {
              if (current < target) {
                current += speed;
                setCounter(current);
                setTimeout(updateCounter, 30);
              } else {
                setCounter(target);
              }
            };
            updateCounter();
          };

          animateCounter(setMembers, 300);
          animateCounter(setEvents, 50);
          animateCounter(setResources, 60);
        }
      },
      { threshold: 0.5 }
    );

    if (countersRef.current) observer.observe(countersRef.current);
    return () => observer.disconnect();
  }, [started]);

  return (
    <div className="landing-page">
      <div className="scrolling-text">
        <p>Welcome to the official platform of BroadBand Networks-KLEF! Empowering students with knowledge and skills in networking technologies.</p>
      </div>
      <div className="hero-section">
        <video className="hero-video" autoPlay loop muted>
          <source src={homeVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-content">
          <h1 className="hero-title">Welcome to BroadBand Networks-KLEF</h1>
          <p className="hero-subtitle">Empowering BroadBand Networks</p>
          
          <p className="hero-description">
            Join a vibrant community of network enthusiasts, learn new skills, and contribute to exciting projects that shape the future of broadband communication.
          </p>
          <br/><br />    
               <button className="cta-button" onClick={() => window.open("https://t.me/+-TgcYRkyEhg0M2Zl", "_blank")}>
            Join Now
          </button>
        </div>
      </div>

      <div className="features-section" ref={countersRef}>
        <h2 className="section-title">Our Strengths</h2>
        <div className="features-container">
          <div className="feature-item">
            <img src={f1} alt="Active Members" className="feature-image" />
            <h3>{members}+</h3>
            <p>Join a community of over {members} active network enthusiasts.</p>
          </div>
          <div className="feature-item">
            <img src={f2} alt="Events Per Year" className="feature-image" />
            <h3>{events}+</h3>
            <p>Engage in more than {events} events annually to boost your skills.</p>
          </div>
          <div className="feature-item">
            <img src={f3} alt="Learning Resources" className="feature-image" />
            <h3>{resources}+</h3>
            <p>Access a wide variety of resources to fuel your learning journey.</p>
          </div>
        </div>
      </div>

      <div className="testimonials-section">
        <h2 className="section-title">What We Have To Say</h2>
        <div className="testimonials-container">
          <div className="testimonial-item">
            <p>This website was built with a lot of dedication and passion. It has been a rewarding experience to create this platform, and I believe it will provide immense value to users!</p>
            <h4>- Pidikiti Sathwik, Y22 Batch, Computer Science and Engineering </h4>
          </div>
          <div className="testimonial-item">
            <p>We wanted to make something unique for our community. This platform represents not just events, but the energy and creativity of our team!</p>
            <h4>- Batchu Lasya Srivalli, Y23 Batch, Computer Science and Engineering</h4>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
