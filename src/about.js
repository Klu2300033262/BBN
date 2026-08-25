
import './about.css';
import mamimage from './images/radhika-rani-mam.png';
import  React, { useEffect } from 'react';
const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="about-container">

      {/* Our Values Section */}
      <h2 className="section-title">Our Values</h2>
      <section className="values-section">

        <div className="value">
          <h3>Mission</h3>
          <p>
            To empower students with strong foundations in broadband and networking
            technologies through hands-on learning, workshops, certifications, and
            real-world projects, bridging the gap between academics and industry.
          </p>
        </div>

        <div className="value">
          <h3>Vision</h3>
          <p>
            To become a leading student technical club that nurtures skilled
            networking professionals and innovators capable of contributing to
            next-generation communication technologies.
          </p>
        </div>

        <div className="value">
          <h3>Community</h3>
          <p>
            To build an inclusive learning community where students collaborate,
            share knowledge, and grow together through technical sessions, peer
            mentoring, and industry interactions.
          </p>
        </div>

      </section>

      <br /><br />

      {/* Our Leadership Section */}
      <h2 className="section-title">Our Leadership</h2>
      <section className="leadership-section">

        <div className="leadership-container">
          <img
            src={mamimage}
            alt="Dr. Ch. Radhika Rani"
            className="leader-image"
          />

          <div className="leader-info">
            <h3>Dr. Chintala Radhika Rani</h3>
            <p>Associate Professor</p>

            <p>
              Dr. Chintala  Radhika Rani is a dedicated academic leader and mentor in
              network engineering with expertise in Juniper technologies. She
              actively guides the Broadband Club by promoting practical learning
              and industry-aligned skill development.
            </p>

            <p>
              Through her mentorship, she inspires students to explore modern
              networking concepts, global certifications, and hands-on projects,
              preparing them for successful careers in broadband, cloud, and
              network engineering domains.
            </p>
          </div>
        </div>

      </section>

      <br /><br />

      {/* Technologies Section */}
      <section className="tech-section">
        <h2 className="section-title">Technologies We Explore</h2>

        <div className="tech-container">

          <div className="tech-item">
            <h3>Fiber Optics</h3>
            <p>
              Understanding fiber optic communication principles and high-speed
              data transmission used in modern broadband networks.
            </p>
          </div>

          <div className="tech-item">
            <h3>5G Networks</h3>
            <p>
              Exploring 5G architecture, low-latency communication, and real-world
              use cases in next-generation wireless networks.
            </p>
          </div>

          <div className="tech-item">
            <h3>Wi-Fi 6</h3>
            <p>
              Learning advanced Wi-Fi standards focused on efficiency, capacity,
              and performance in high-density environments.
            </p>
          </div>

          <div className="tech-item">
            <h3>Satellite Broadband</h3>
            <p>
              Studying satellite communication concepts to enable connectivity in
              remote and underserved regions.
            </p>
          </div>

          <div className="tech-item">
            <h3>Network Slicing</h3>
            <p>
              Understanding how virtual networks are created within a physical
              network to support diverse applications.
            </p>
          </div>

          <div className="tech-item">
            <h3>Edge Computing</h3>
            <p>
              Exploring edge computing concepts to improve response time and
              reduce bandwidth usage in modern networks.
            </p>
          </div>

          <div className="tech-item">
            <h3>Software-Defined Networking (SDN)</h3>
            <p>
              Learning centralized network control and flexible traffic
              management using SDN technologies.
            </p>
          </div>

          <div className="tech-item">
            <h3>Network Virtualization</h3>
            <p>
              Understanding virtualization techniques for scalable and efficient
              management of network resources.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};

export default About;
