import Navbar from "../components/Navbar.jsx";

function BookingPage() {
  return (
    <main className="booking-page">
      <Navbar />

      <section className="booking-page__hero">
        <div className="booking-page__topline">
          <span>06 / Booking</span>
          <span>ÉLAN Beauty Studio</span>
        </div>

        <div className="booking-page__hero-grid">
          <div>
            <p>Reserve your appointment</p>

            <h1>
              Your ÉLAN
              <br />
              <em>starts here.</em>
            </h1>
          </div>

          <p className="booking-page__intro">
            Select your service and preferred date, then share a few details
            about your appointment.
          </p>
        </div>
      </section>

      <section className="booking-page__content">
        <form className="booking-page__form">
          <div className="booking-page__form-grid">
            <label>
              <span>Service</span>

              <select defaultValue="">
                <option value="" disabled>
                  Choose a service
                </option>
                <option>Soft Glam</option>
                <option>Full Glam</option>
                <option>Bridal</option>
                <option>Editorial</option>
              </select>
            </label>

            <label>
              <span>Date</span>
              <input type="date" />
            </label>

            <label>
              <span>Preferred Time</span>

              <select defaultValue="">
                <option value="" disabled>
                  Select a time
                </option>
                <option>9:00 AM</option>
                <option>11:00 AM</option>
                <option>1:00 PM</option>
                <option>3:00 PM</option>
                <option>5:00 PM</option>
              </select>
            </label>

            <label>
              <span>Full Name</span>
              <input type="text" placeholder="Your name" />
            </label>

            <label>
              <span>Email</span>
              <input type="email" placeholder="you@email.com" />
            </label>

            <label>
              <span>Phone</span>
              <input type="tel" placeholder="+234..." />
            </label>

            <label className="booking-page__full">
              <span>Notes</span>

              <textarea
                rows="5"
                placeholder="Tell us anything we should know about your appointment"
              />
            </label>
          </div>

          <button type="button" className="booking-page__submit">
            Request appointment
            <span>↗</span>
          </button>
        </form>
      </section>
    </main>
  );
}

export default BookingPage;