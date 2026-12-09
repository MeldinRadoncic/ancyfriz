import React from 'react';
import Reveal from './Reveal';
import Button from './Button';
import Heading from './Heading';
import Paragraph from './Paragraph';
import PageSection from './PageSection';
import SectionHeader from './SectionHeader';
import SiteText from '../../AppData/SiteText';
import ContactData from '../../AppData/ContactData';

// Salon location: address, phone, email and opening hours. Every value comes from
// ContactData, so a change there updates this section and the footer.
const LocationSection = ({ titleId = 'location-title' }) => {
  const text = SiteText.location;
  return (
    <PageSection tone='cream' labelledBy={titleId}>
      <SectionHeader
        titleId={titleId}
        eyebrow={text.eyebrow}
        title={text.title}
        lead={text.lead}
      />
      <Reveal className='hp-location__grid'>
        <div className='hp-location__info'>
        <div className='hp-location__block'>
          <Heading level={3}>{text.addressTitle}</Heading>
          <address className='hp-location__address'>
            <Paragraph variant='muted'>{ContactData.street}</Paragraph>
            <Paragraph variant='muted'>{ContactData.district}</Paragraph>
            <Paragraph variant='muted'>{ContactData.city}</Paragraph>
          </address>
          <Button variant='outline' href={ContactData.mapsHref} target='_blank' rel='noreferrer' ariaLabel={text.mapsAria}>
            {text.mapsCta}
          </Button>
        </div>

        <div className='hp-location__block'>
          <Heading level={3}>{text.contactTitle}</Heading>
          <Paragraph variant='strong'>{text.phoneLabel}</Paragraph>
          <a className='hp-link' href={ContactData.phoneHref}>{ContactData.phone}</a>
          <Paragraph variant='strong'>{text.emailLabel}</Paragraph>
          <a className='hp-link' href={`mailto:${ContactData.email}`}>{ContactData.email}</a>
        </div>

        <div className='hp-location__block'>
          <Heading level={3}>{text.hoursTitle}</Heading>
          <ul className='hp-location__list'>
            {ContactData.hours.map((row) => (
              <li className='hp-location__row' key={row.days}>
                <Paragraph variant='strong'>{row.days}</Paragraph>
                <Paragraph variant='muted'>{row.time}</Paragraph>
              </li>
            ))}
          </ul>
        </div>
        </div>
        <div className='hp-location__map'>
          <iframe
            src={ContactData.mapsEmbedSrc}
            title={text.mapTitle}
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
        </div>
      </Reveal>
    </PageSection>
  );
};

export default LocationSection;
