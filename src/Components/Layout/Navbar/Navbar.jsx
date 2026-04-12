import React, { useState } from "react";

import NavbarData from "../../../AppData/NavbarData";
import NavItem from "./NavItem";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const closeDrawer = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className='w-full bg-primary-dark px-4 sm:px-6 md:px-12 lg:px-16 md:fixed md:top-0 z-50 shadow-lg border-b border-accent-gold/20'>
        <div className='flex items-center justify-between py-1.5 md:py-3'>
          {/* Logo */}
          <a href='/' className='flex items-center space-x-2'>
            <img
              src='/logo-dark.svg'
              alt='Ancy Friz Logo'
              width={100}
              height={32}
              className='md:w-[120px] md:h-[40px] w-[100px] h-[32px] transition-transform duration-300 hover:scale-105'
            />
          </a>

          {/* Hamburger Button for mobile screens */}
          <div
            className='text-2xl text-accent-gold cursor-pointer md:hidden transition-colors hover:text-emerald-glow'
            onClick={toggleDrawer}>
            {isOpen ? "✕" : "☰"}
          </div>

          {/* Desktop Links */}
          <div className='hidden md:flex items-center space-x-8'>
            {NavbarData.map((item) => (
              <NavItem
                key={item.id}
                to={item.link}
                label={item.title}
                className='text-text-light hover:text-accent-gold font-medium transition-colors duration-300 relative group'
              />
            ))}
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`fixed top-0 right-0 bg-primary-dark shadow-xl transform transition-all duration-300 ease-in-out ${
            isOpen
              ? "translate-x-0 min-h-screen z-50"
              : "translate-x-full"
          } w-3/4 sm:w-1/2 md:hidden border-l border-accent-gold/20`}>
          {/* Close Button */}
          <div className='flex justify-end p-6'>
            <button
              className='text-3xl text-accent-gold hover:text-emerald-glow cursor-pointer transition-colors'
              onClick={closeDrawer}>
              ✕
            </button>
          </div>

          {/* Drawer Links */}
          <div className='flex flex-col items-start space-y-6 p-8 text-text-light'>
            {NavbarData.map((item) => (
              <NavItem
                key={item.id}
                to={item.link}
                onClick={closeDrawer}
                textColor='text-text-light hover:text-accent-gold'
                icon={item.icon}
                label={item.title}
              />
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar - only on desktop (matches actual navbar height ~64px) */}
      <div className='hidden md:block h-16'></div>
    </>
  );
};

export default Navbar;
