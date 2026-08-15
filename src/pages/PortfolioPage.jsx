import Navbar from "../components/Navbar.jsx";

const portfolioItems = [
  {
    number: "01",
    title: "Soft Glam",
    category: "Beauty Portrait",
    className: "portfolio-card portfolio-card--one",
  },
  {
    number: "02",
    title: "Bridal Detail",
    category: "Wedding Beauty",
    className: "portfolio-card portfolio-card--two",
  },
  {
    number: "03",
    title: "Editorial Rose",
    category: "Creative Direction",
    className: "portfolio-card portfolio-card--three",
  },
  {
    number: "04",
    title: "Evening Glam",
    category: "Event Beauty",
    className: "portfolio-card portfolio-card--four",
  },
  {
    number: "05",
    title: "Skin Study",
    category: "Natural Finish",
    className: "portfolio-card portfolio-card--five",
  },
  {
    number: "06",
    title: "ÉLAN Bride",
    category: "Signature Bridal",
    className: "portfolio-card portfolio-card--six",
  },
];

function PortfolioPage() {
  return (
    <main className="portfolio-page">
      <Navbar />

      <section className="portfolio-page__hero">
        <div className="portfolio-page__topline">
          <span>02 / Portfolio</span>
          <span>Selected Beauty Studies</span>
        </div>

        <div className="portfolio-page__hero-grid">
          <div>
            <p>Selected Work</p>

            <h1>
              Faces,
              <br />
              <em>reimagined.</em>
            </h1>
          </div>

          <p className="portfolio-page__intro">
            A collection of beauty studies shaped through light, texture,
            precision and an instinct for what makes every face distinct.
          </p>
        </div>
      </section>

      <section className="portfolio-page__grid">
        {portfolioItems.map((item) => (
          <article
            key={item.number}
            className={item.className}
          >
            <div className="portfolio-card__visual">
              <span className="portfolio-card__mark">É.</span>

              <div className="portfolio-card__glow" />
            </div>

            <div className="portfolio-card__meta">
              <span>{item.number}</span>

              <div>
                <h2>{item.title}</h2>
                <p>{item.category}</p>
              </div>

              <span>↗</span>
            </div>
          </article>
        ))}
      </section>

      <section className="portfolio-page__statement">
        <p>ÉLAN Portfolio</p>

        <h2>
          Beauty that still
          <br />
          <em>looks like you.</em>
        </h2>
      </section>

      <section className="portfolio-page__cta">
        <p>Become part of the story</p>

        <h2>
          Your next look
          <br />
          <em>starts here.</em>
        </h2>

        <a href="/booking">
          Book a session
          <span>↗</span>
        </a>
      </section>
    </main>
  );
}

export default PortfolioPage;