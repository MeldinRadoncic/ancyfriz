import React from 'react';
import Meta from '../../Meta';
import PageLayout from '../../Sections/PageLayout';
import PageSection from '../../Sections/PageSection';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import Reveal, { ReducedMotionProvider } from '../../Sections/Reveal';
import { ContactData, PrivacyPolicyData } from '../../../AppData/Data';

// Privacy policy text lives in PrivacyPolicyData (Data.js). Change it there and this page updates.
// Not indexed by search engines: noindex, nofollow.
const PrivacyPolicyPage = () => (
  <ReducedMotionProvider>
    <Meta
      title='Politika privatnosti – Ancy Friz frizerski salon u Sarajevu'
      description='Politika privatnosti web stranice Ancy Friz: koje podatke prikupljamo putem kontakt forme, kako ih koristimo, čuvamo i štitimo te koja su vaša prava.'
      index='noindex'
      follow='nofollow'
    />
    <PageLayout>
      <PageSection tone='light' labelledBy='privacy-hero-title'>
        <Reveal className='hp-stack'>
          <Paragraph variant='eyebrow'>Pravne informacije</Paragraph>
          <Heading level={1} id='privacy-hero-title'>Politika privatnosti.</Heading>
          <Paragraph variant='lead'>{PrivacyPolicyData.intro}</Paragraph>
        </Reveal>
      </PageSection>

      <PageSection tone='cream'>
        <Reveal className='hp-legal'>
          <Paragraph variant='muted'>
            Datum stupanja na snagu: {PrivacyPolicyData.effectiveDate}
          </Paragraph>

          {PrivacyPolicyData.sections.map((section) => (
            <article key={section.title} className='hp-legal__section'>
              <Heading level={2} size='md'>{section.title}</Heading>
              {section.paragraphs.map((text) => (
                <Paragraph key={text} variant='muted'>{text}</Paragraph>
              ))}
              {section.items && (
                <ul className='hp-legal__list'>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.showContact && (
                <ul className='hp-legal__list'>
                  <li>
                    <a className='hp-link' href={ContactData.phoneHref}>{ContactData.phone}</a>
                  </li>
                  <li>
                    <a className='hp-link' href={`mailto:${ContactData.email}`}>{ContactData.email}</a>
                  </li>
                </ul>
              )}
            </article>
          ))}
        </Reveal>
      </PageSection>
    </PageLayout>
  </ReducedMotionProvider>
);

export default PrivacyPolicyPage;
