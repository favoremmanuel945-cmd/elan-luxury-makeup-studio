import Navbar from "../components/Navbar.jsx";

const services = [
  {
    number: "01",
    title: "Soft Glam",
    subtitle: "Refined · Radiant · Effortless",
    description:
      "A polished, luminous finish designed to enhance your features while keeping the final look soft, balanced and natural.",
  },
  {
    number: "02",
    title: "Full Glam",
    subtitle: "Defined · Sculpted · Statement",
    description:
      "A more elevated finish with stronger definition, sculpting and impact for events, shoots and statement moments.",
  },
  {
    number: "03",
    title: "Bridal",
    subtitle: "Timeless · Personal · Elevated",
    description:
      "A tailored bridal experience focused on longevity, refinement and a look that photographs beautifully from ceremony to reception.",
  },
  {
    number: "04",
    title: "Editorial",
    subtitle: "Conceptual · Expressive · Precise",
    description:
      "Creative makeup direction for editorials, campaigns, fashion content and visual concepts requiring a more artistic approach.",
  },
];

function ServicesPage() {
  return (
    <main className="services-page">
      <Navbar />

      <section className="services-page__hero">
        <div className="services-page__hero-top">
          <span>01 / Services</span>
          <span>Lagos · Nigeria</span>
        </div>

        <div className="services-page__hero-grid">
          <div>
            <p className="services-page__eyebrow">
              Signature Beauty Services
            </p>

            <h1>
              Beauty designed
              <br />
              <em>around you.</em>
            </h1>
          </div>

          <p className="services-page__intro">
            Every appointment is approached with precision, intention and an
            understanding that no two faces, moments or clients are the same.
          </p>
        </div>
      </section>

      <section className="services-page__list">
        {services.map((service) => (
          <article className="services-page__service" key={service.number}>
            <span className="services-page__number">{service.number}</span>

            <div className="services-page__service-title">
              <h2>{service.title}</h2>
              <p>{service.subtitle}</p>
            </div>

            <p className="services-page__description">
              {service.description}
            </p>

            <a href="/booking" className="services-page__arrow">
              ↗
            </a>
          </article>
        ))}
      </section>

      <section className="services-page__experience">
        <p>More than makeup</p>

        <div>
          <h2>
            The appointment
            <br />
            <em>is part of the experience.</em>
          </h2>

          <p>
            From preparation to final detail, every session is designed to feel
            considered, calm and elevated — whether you're preparing for your
            wedding, a campaign or a night that matters.
          </p>
        </div>
      </section>

      <section className="services-page__cta">
        <p>Ready when you are</p>

        <h2>
          Your moment.
          <br />
          <em>Your face. Your ÉLAN.</em>
        </h2>

        <a href="/booking">
          Book a session
          <span>↗</span>
        </a>
      </section>
    </main>
  );
}

export default ServicesPage;