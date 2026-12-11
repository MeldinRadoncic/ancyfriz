import React, {
  useEffect,
} from "react";
import AOS from "aos";
import "aos/dist/aos.css";



import "./App.css";
import Pages from "./Components/Routes/Pages";
import Navbar from "./Components/Layout/Navbar/Navbar";
import Footer from "./Components/Layout/Footer/Footer";
import FooterBar from "./Components/Layout/Footer/FooterBar";
import SiteCTA from "./Components/Layout/SiteCTA";
import SiteLocation from "./Components/Layout/SiteLocation";
import Meta from "./Components/Meta";

function App() {
  // Initialize AOS library for animations
  useEffect(() => {
    AOS.init({ duration: 1000 }); // 1-second animations
    AOS.refresh(); // Refresh for dynamic content
  }, []);

  return (
    <>
      {/* Default metadata for every page. Pages override only what they pass in. */}
      <Meta canonical={false} />
      {/* Navbar component contains the navigation links of the website. */}
      <Navbar />
      {/* Pages component contains all the routes of the website. */}
      <Pages />
      {/* SiteLocation shows the salon address, contact and hours on every page. */}
      <SiteLocation />
      {/* SiteCTA is the closing call to action, shown on every page. */}
      <SiteCTA />
      {/* Footer component contains the footer of the website. */}
      <Footer />
      {/* FooterBar component contains the footer bar of the website. */}
      <FooterBar />
    </>
  );
}

export default App;
