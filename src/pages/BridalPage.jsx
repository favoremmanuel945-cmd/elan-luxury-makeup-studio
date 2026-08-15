import Navbar from "../components/Navbar.jsx";

function BridalPage() {
  return (
    <main className="bridal-page">
      <Navbar />

      <section className="bridal-page__hero">
        <div className="bridal-page__topline">
          <span>04 / Bridal</span>
          <span>ÉLAN Bridal Experience</span>
        </div>

        <div className="bridal-page__hero-grid">
          <div>
            <p>Signature Bridal</p>

            <h1>
              Your face.
              <br />
              <em>Your moment.</em>
            </h1>
          </div>

          <p className="bridal-page__intro">
            Bridal makeup designed around longevity, photography, comfort and
            the feeling that you still look unmistakably like yourself.
          </p>
        </div>
      </section>

      <section className="bridal-page__feature">
        <div className="bridal-page__feature-visual">
          <span>É.</span>
          <small>Bridal Study / 01</small>
        </div>

        <div className="bridal-page__feature-copy">
          <p>Designed for the day</p>

          <h2>
            Timeless,
            <br />
            <em>not trend-led.</em>
          </h2>

          <p>
            Every bridal look is built around the bride, the dress, the light,
            the venue and the emotion of the day — creating a finish that feels
            polished in person and photographs beautifully.
          </p>
        </div>
      </section>

      <section className="bridal-page__process">
        <div className="bridal-page__process-header">
          <p>The Bridal Process</p>

          <h2>
            Considered
            <br />
            <em>from first touch.</em>
          </h2>
        </div>

        <div className="bridal-page__steps">
          <article>
            <span>01</span>
            <h3>Consultation</h3>
            <p>
              We discuss your references, ceremony, styling and the finish you
              want to achieve.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Trial</h3>
            <p>
              The look is refined ahead of the wedding so the final direction
              feels completely intentional.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Wedding Day</h3>
            <p>
              Calm preparation, precision application and final detailing
              designed to last through the entire celebration.
            </p>
          </article>
        </div>
      </section>

      <section className="bridal-page__packages">
        <div className="bridal-page__packages-top">
          <p>Bridal Options</p>

          <h2>
            Made for
            <br />
            <em>your celebration.</em>
          </h2>
        </div>

        <div className="bridal-page__package-list">
          <article>
            <span>01</span>

            <div>
              <h3>The Bride</h3>
              <p>Signature bridal makeup for the wedding day.</p>
            </div>

            <span>↗</span>
          </article>

          <article>
            <span>02</span>

            <div>
              <h3>Bridal Party</h3>
              <p>Coordinated beauty for bridesmaids and selected guests.</p>
            </div>

            <span>↗</span>
          </article>

          <article>
            <span>03</span>

            <div>
              <h3>Full Bridal Experience</h3>
              <p>Consultation, trial, wedding-day makeup and touch-up support.</p>
            </div>

            <span>↗</span>
          </article>
        </div>
      </section>

      <section className="bridal-page__quote">
        <p>For the photographs you'll keep forever</p>

        <h2>
          Beautiful now.
          <br />
          <em>Beautiful years from now.</em>
        </h2>
      </section>

      <section className="bridal-page__cta">
        <p>Reserve your date</p>

        <h2>
          Begin your
          <br />
          <em>bridal experience.</em>
        </h2>

        <a href="/booking">
          Enquire for your date
          <span>↗</span>
        </a>
      </section>
    </main>
  );
}

export default BridalPage;