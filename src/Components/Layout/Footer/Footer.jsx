import React from 'react';
import SocialMediaData from '../../../AppData/SocialMediaData';
import NavbarData from '../../../AppData/NavbarData';
import ContactData from '../../../AppData/ContactData';

const Footer = () => (
  <footer className='site-footer'>
    <div className='site-footer__inner'>
      <div className='site-footer__grid'>
        <div className='site-footer__col'>
          <h2 className='site-footer__brand'>Ancy Friz</h2>
          <p className='site-footer__text'>
            Frizerski salon u Sarajevu za žene i muškarce. Savjetujemo prije svake usluge.
          </p>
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
          <h3 className='site-footer__heading'>Posjetite nas</h3>
          <address className='site-footer__text site-footer__address'>
            <span>{ContactData.street}</span>
            <span>{ContactData.district}</span>
            <span>{ContactData.city}</span>
            <span>{ContactData.country}</span>
          </address>
          <div className='site-footer__contact'>
            <div>
              <p className='site-footer__label'>Telefon</p>
              <a className='site-footer__link' href={ContactData.phoneHref}>{ContactData.phone}</a>
            </div>
            <div>
              <p className='site-footer__label'>Email</p>
              <a className='site-footer__link site-footer__email' href={`mailto:${ContactData.email}`}>{ContactData.email}</a>
            </div>
          </div>
        </div>

        <div className='site-footer__col'>
          <h3 className='site-footer__heading'>Radno vrijeme</h3>
          <ul className='site-footer__hours'>
            <li><span>Pon – Sub</span> 9:00 – 18:00</li>
            <li><span>Nedjelja</span> 10:00 – 14:00</li>
            <li><span>Utorak</span> Zatvoreno</li>
          </ul>
        </div>

        <div className='site-footer__col'>
          <h3 className='site-footer__heading'>Brze veze</h3>
          <ul className='site-footer__links'>
            {NavbarData.slice(0, 4).map((page) => (
              <li key={page.id}>
                <a className='site-footer__link' href={page.link}>{page.title}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
