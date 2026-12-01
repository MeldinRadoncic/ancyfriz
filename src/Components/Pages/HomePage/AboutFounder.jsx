import React from "react";

import Section from "../../Section";
import SecondaryTitle from "../../Titles/SecondaryTitle";
import Button from "../../Button";

const AboutFounder = () => {
  return (
    <Section>
      <div className='flex flex-col md:flex-row justify-center items-center px-4 md:px-8'>
        <div className='flex flex-col items-center md:items-start text-center md:text-left md:w-1/2'>
          <SecondaryTitle
            title='Ja sam Anida'
            className='mb-4 text-2xl md:text-3xl font-semibold text-accent-rose-gold'
          />
          <p className='paragraph mb-6 text-sm sm:text-base md:text-lg lg:text-xl'>
          Vaša kosa u sigurnim rukama
          </p>
          <div className='mt-12 drop-shadow-md w-full lg:w-1/2 mx-auto md:mx-0'>
      
      <Button
        title='O Meni'
        link='/anidaimamovic'
        className='w-full bg-button-black text-white'
      />

      </div>

        </div>
        <div className='mt-10 md:mt-0 md:w-1/2 w-full flex justify-center'>
          <div className='relative w-full max-w-sm sm:max-w-md mx-auto'>
            {/* Gold frame offset behind the portrait */}
            <div className='absolute -inset-3 sm:-inset-4 border-2 border-accent-gold/40 rounded-2xl' aria-hidden='true'></div>

            <img
              src='/images/AnidaPage/anidaimamovicsalon.webp'
              alt='Anida Imamović, vlasnica frizerskog salona AncyFriz u Sarajevu'
              width={511}
              height={880}
              loading='lazy'
              decoding='async'
              className='relative z-10 w-full h-auto object-contain object-bottom'
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default AboutFounder;
