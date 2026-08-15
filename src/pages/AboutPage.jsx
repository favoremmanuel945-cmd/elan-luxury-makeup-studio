import Navbar from "../components/Navbar.jsx";

function AboutPage() {
  return (
    <main className="about-page">
      <Navbar />

      <section className="about-page__hero">
        <div className="about-page__topline">
          <span>03 / About</span>
          <span>ÉLAN Beauty Studio</span>
        </div>

        <div className="about-page__hero-grid">
          <div>
            <p>Our Philosophy</p>

            <h1>
              Beauty begins
              <br />
              <em>with intention.</em>
            </h1>
          </div>

          <p className="about-page__intro">
            ÉLAN is built around the belief that makeup should enhance identity,
            not hide it. Every look is created with precision, restraint and an
            understanding of the person wearing it.
          </p>
        </div>
      </section>

      <section className="about-page__story">
        <div className="about-page__story-label">
          <span>01</span>
          <p>The Studio</p>
        </div>

        <div className="about-page__story-content">
          <h2>
            Artistry,
            <br />
            <em>refined.</em>
          </h2>

          <div className="about-page__story-copy">
            <p>
              From bridal beauty to editorial transformation, ÉLAN approaches
              every face as its own visual language.
            </p>

            <p>
              The goal is never excess for the sake of excess. It is balance,
              texture, tone and detail — brought together to create a finish that
              feels elevated while remaining unmistakably personal.
            </p>
          </div>
        </div>
      </section>

      <section className="about-page__values">
        <article>
          <span>01</span>
          <h3>Precision</h3>
          <p>
            Every detail is considered, from preparation and skin finish to the
            smallest final adjustment.
          </p>
        </article>

        <article>
          <span>02</span>
          <h3>Identity</h3>
          <p>
            Makeup should amplify the person beneath it, not replace them.
          </p>
        </article>

        <article>
          <span>03</span>
          <h3>Experience</h3>
          <p>
            The process should feel as thoughtful and elevated as the final look.
          </p>
        </article>
      </section>

      <section className="about-page__quote">
        <p>ÉLAN Philosophy</p>

        <h2>
          Makeup isn't a mask.
          <br />
          <em>It's a language.</em>
        </h2>
      </section>

      <section className="about-page__cta">
        <p>Experience ÉLAN</p>

        <h2>
          Your beauty,
          <br />
          <em>considered.</em>
        </h2>

        <a href="/booking">
          Book a session
          <span>↗</span>
        </a>
      </section>
    </main>
  );
}

export default AboutPage;