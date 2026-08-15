import Navbar from "../components/Navbar.jsx";
import CinematicHero from "../components/CinematicHero.jsx";
import FloatingMakeupScene from "../components/FloatingMakeupScene.jsx";

function HomePage() {
  return (
    <main className="home">
      <div className="homepage-nav">
        <Navbar />
      </div>

      <CinematicHero />

      <section className="philosophy">
        <div className="philosophy__topline">
          <span>02</span>
          <span>The Élan Philosophy</span>
          <span>Beauty · Artistry · Precision</span>
        </div>

        <div className="philosophy__headline">
          <h2>
            Makeup isn't
            <br />
            <em>a mask.</em>
          </h2>

          <p>
            We treat makeup as an extension of identity — refined, expressive
            and deeply personal.
          </p>
        </div>

        <div className="philosophy__scene">
          <FloatingMakeupScene />
        </div>

        <div className="philosophy__statement philosophy__statement--wide">
          <div>
            <p className="philosophy__statement-kicker">Our approach</p>

            <h3>
              It's a
              <br />
              <em>language.</em>
            </h3>
          </div>

          <div>
            <p className="philosophy__statement-copy">
              Every face is approached as a unique canvas. From intimate bridal
              moments to editorial transformations, ÉLAN creates beauty that
              still feels unmistakably you.
            </p>

            <a href="/about" className="philosophy__link">
              Discover our philosophy
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="services-preview__header">
          <p>Signature Services</p>

          <h2>
            Designed for
            <br />
            <em>your moment.</em>
          </h2>
        </div>

        <div className="services-preview__list">
          <a href="/services" className="service-row">
            <span>01</span>
            <h3>Soft Glam</h3>
            <p>Refined · Radiant · Effortless</p>
            <span className="service-row__arrow">↗</span>
          </a>

          <a href="/services" className="service-row">
            <span>02</span>
            <h3>Full Glam</h3>
            <p>Defined · Sculpted · Statement</p>
            <span className="service-row__arrow">↗</span>
          </a>

          <a href="/bridal" className="service-row">
            <span>03</span>
            <h3>Bridal</h3>
            <p>Timeless · Personal · Elevated</p>
            <span className="service-row__arrow">↗</span>
          </a>

          <a href="/services" className="service-row">
            <span>04</span>
            <h3>Editorial</h3>
            <p>Conceptual · Expressive · Precise</p>
            <span className="service-row__arrow">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}

export default HomePage;