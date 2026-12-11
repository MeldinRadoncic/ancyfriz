import React from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LandingPage from "../Pages/HomePage/LandingPage.jsx";
import AboutUs from "../Pages/AboutPage/AboutPage.jsx"; 
import ServicesPage from "../Pages/ServicesPage/ServicesPage.jsx";
import GalleryPage from "../Pages/GalleryPage/GalleryPage.jsx";
import AnidaPage from "../Pages/AnidaPage/AnidaPage.jsx"
import ContactPage from "../Pages/ContactPage/ContactPage.jsx";
import PrivacyPolicyPage from "../Pages/PrivacyPolicy/PrivacyPolicyPage.jsx";
import NoMatchPage from "../Pages/NoMatchPage/NoMatchPage.jsx";

// This is the main component that will be used to render all the pages of the website.
const Pages = () => {
  return (
    <Routes>
      <Route
        path='/'
        element={<LandingPage />}
      />
      <Route path='/onama/' element={<AboutUs />} />
      <Route path='/usluge' element={<ServicesPage />} />
      <Route path='/galerija' element={<GalleryPage />} />
            <Route path='/anida' element={<AnidaPage />}/>
            {/* Old founder URL: production redirects it with vercel.json; this keeps it working locally too. */}
            <Route path='/anidaimamovic' element={<Navigate to='/anida' replace />}/>
            <Route path='/kontakt' element={<ContactPage />}/> 
            <Route path='/privacy-policy' element={<PrivacyPolicyPage />}/>
      <Route path='*' element={<NoMatchPage />} /> 

    </Routes>
  );
};

export default Pages;
