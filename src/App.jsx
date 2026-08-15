import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import ServicesPage from "./pages/ServicesPage.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import BridalPage from "./pages/BridalPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import BookingPage from "./pages/BookingPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/services"
          element={<ServicesPage />}
        />

        <Route
          path="/portfolio"
          element={<PortfolioPage />}
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />

        <Route
          path="/bridal"
          element={<BridalPage />}
        />

        <Route
          path="/contact"
          element={<ContactPage />}
        />

        <Route
          path="/booking"
          element={<BookingPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;