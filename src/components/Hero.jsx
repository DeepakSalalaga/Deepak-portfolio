import heroImage from "../assets/deepak-hero.webp";

const resumeUrl = "/UIUX%20Designer.pdf";

const proofPoints = [
  "Worked on MaaBooking platform",
  "Designed marketing creatives & UI",
  "Managed ad campaigns for engagement growth",
];

function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="eyebrow">Open to UI/UX design roles</p>
          <h1>Salagala Deepak</h1>
          <p className="hero-role">UI/UX Designer • Branding</p>
          <p className="hero-copy">
            Designing clean and user-friendly digital experiences
          </p>
          <p className="hero-copy">
            I create intuitive interfaces that simplify user journeys and improve usability while supporting business goals.</p>
          <ul className="proof-list" aria-label="Professional proof points">
            {proofPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <div className="hero-actions">
            <a className="primary-btn" href="/projects">
              View Projects
            </a>
            {/* <a className="secondary-btn" href={resumeUrl} target="_blank" rel="noreferrer">
              Preview Resume
            </a> */}
            <a className="secondary-btn" href={resumeUrl} download>
              Download Resume
            </a>
          </div>
        </div>

        <div className="profile-card">
          <div className="energy-sphere" aria-hidden="true">
            <span className="sphere-core"></span>
            <span className="sphere-ring sphere-ring-one"></span>
            <span className="sphere-ring sphere-ring-two"></span>
            <span className="sphere-particles"></span>
          </div>
          <img src={heroImage} alt="Deepak professional portrait" />
          <div className="profile-note">
            <span>Available for</span>
            <strong>UI/UX Design & Digital Marketing Roles</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
