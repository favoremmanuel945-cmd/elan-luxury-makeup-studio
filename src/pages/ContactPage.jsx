import Navbar from "../components/Navbar.jsx";

function ContactPage() {
  return (
    <main className="contact-page">
      <Navbar />

      <section className="contact-page__hero">
        <div className="contact-page__topline">
          <span>05 / Contact</span>
          <span>ÉLAN Beauty Studio</span>
        </div>

        <div className="contact-page__hero-grid">
          <div>
            <p>Get in touch</p>

            <h1>
              Let's create
              <br />
              <em>something beautiful.</em>
            </h1>
          </div>

          <p className="contact-page__intro">
            For bookings, collaborations, bridal enquiries and creative
            projects, reach out and we'll guide you through the next step.
          </p>
        </div>
      </section>

      <section className="contact-page__details">
        <article>
          <span>01</span>
          <p>Email</p>
          <h2>hello@elanbeauty.studio</h2>
        </article>

        <article>
          <span>02</span>
          <p>Instagram</p>
          <h2>@elanbeautystudio</h2>
        </article>

        <article>
          <span>03</span>
          <p>WhatsApp</p>
          <h2>Message the studio</h2>
        </article>

        <article>
          <span>04</span>
          <p>Location</p>
          <h2>Lagos, Nigeria</h2>
        </article>
      </section>

      <section className="contact-page__form-section">
        <div className="contact-page__form-copy">
          <p>General Enquiry</p>

          <h2>
            Tell us what
            <br />
            <em>you have in mind.</em>
          </h2>

          <p>
            Share a few details about your event, shoot or appointment and the
            studio can follow up with availability and next steps.
          </p>
        </div>

        <form className="contact-page__form">
          <label>
            <span>Name</span>
            <input type="text" placeholder="Your name" />
          </label>

          <label>
            <span>Email</span>
            <input type="email" placeholder="you@email.com" />
          </label>

          <label>
            <span>Enquiry Type</span>
            <select defaultValue="">
              <option value="" disabled>
                Select enquiry
              </option>
              <option>Makeup Appointment</option>
              <option>Bridal</option>
              <option>Editorial / Shoot</option>
              <option>Collaboration</option>
            </select>
          </label>

          <label>
            <span>Message</span>
            <textarea
              rows="5"
              placeholder="Tell us about your enquiry"
            />
          </label>

          <button type="button">
            Send enquiry
            <span>↗</span>
          </button>
        </form>
      </section>

      <section className="contact-page__cta">
        <p>Prefer to book directly?</p>

        <h2>
          Your appointment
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

export default ContactPage;