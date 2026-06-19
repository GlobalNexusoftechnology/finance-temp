import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Book from "../pages/Book";
import Contact from "../pages/Contact";
import Disclaimer from "../pages/Disclaimer";
import FAQ from "../pages/FAQ";
import Pricing from "../pages/Pricing";
import Privacy from "../pages/Privacy";
import Resources from "../pages/Resources";
import Terms from "../pages/Terms";
import Services from "../pages/Services";
import ServiceDetails from "../pages/ServiceDetails";
import MainLayout from "../layouts/MainLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/book" element={<Book />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/disclaimer" element={<Disclaimer />} />

          <Route path="/faq" element={<FAQ />} />

          <Route path="/pricing" element={<Pricing />} />

          <Route path="/privacy" element={<Privacy />} />

          <Route path="/resources" element={<Resources />} />

          <Route path="/terms" element={<Terms />} />

          <Route path="/services" element={<Services />} />

          <Route
            path="/services/:slug"
            element={<ServiceDetails />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}
