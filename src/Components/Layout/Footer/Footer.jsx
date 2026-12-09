import React from 'react';
import { ContactData, FooterData, NavbarData, SocialMediaData } from '../../../AppData/Data';

// Footer: every value comes from Data.js (FooterData, ContactData, NavbarData, SocialMediaData).
const Footer = () => (
  <footer className='site-footer'>
    <div className='site-footer__inner'>
      <div className='site-footer__grid'>
        <div className='site-footer__col'>
          <h2 className='site-footer__brand'>{FooterData.brand}</h2>
          <p className='site-footer__text'>{FooterData.tagline}</p>
          <ul className='site-footer__social'>
            {SocialMediaData.map((social) => (
              <li key={social.id}>
                <a href={social.link} target='_blank' rel='noreferrer' aria-label={`${social.title} (otvara se u novom prozoru)`}>
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className='site-footer__col'>
          <h3 className='site-footer__heading'>{FooterData.visitTitle}</h3>
          <address className='site-footer__text site-footer__address'>
            <span>{ContactData.street}</span>
            <span>{ContactData.district}</span>
            <span>{ContactData.city}</span>
            <span>{ContactData.country}</span>
          </address>
          <div className='site-footer__contact'>
            <div>
              <p className='site-footer__label'>{FooterData.phoneLabel}</p>
              <a className='site-footer__link' href={ContactData.phoneHref}>{ContactData.phone}</a>
            </div>
            <div>
              <p className='site-footer__label'>{FooterData.emailLabel}</p>
              <a className='site-footer__link site-footer__email' href={`mailto:${ContactData.email}`}>{ContactData.email}</a>
            </div>
          </div>
        </div>

        <div className='site-footer__col'>
          <h3 className='site-footer__heading'>{FooterData.hoursTitle}</h3>
          <ul className='site-footer__hours'>
            {ContactData.hours.map((row) => (
              <li key={row.days}><span>{row.days}</span> {row.time}</li>
            ))}
          </ul>
        </div>

        <div className='site-footer__col'>
          <h3 className='site-footer__heading'>{FooterData.quickLinksTitle}</h3>
          <ul className='site-footer__links'>
            {FooterData.quickLinks.map((item) => (
              <li key={item.id}>
                <a className='site-footer__link' href={item.to}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
