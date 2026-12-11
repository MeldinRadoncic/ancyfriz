import React, { useCallback, useRef, useState } from 'react';
import Meta from '../../Meta';
import PageLayout from '../../Sections/PageLayout';
import PageSection from '../../Sections/PageSection';
import Heading from '../../Sections/Heading';
import Paragraph from '../../Sections/Paragraph';
import SectionHeader from '../../Sections/SectionHeader';
import Reveal, { ReducedMotionProvider } from '../../Sections/Reveal';
import Lightbox from '../../Sections/Lightbox';

// Page-only copy and photos live in this file. Photos are the salon's own work.
const PHOTOS = [
  { src: '/images/GalleryPage/duga-kosa-topli-bakreni-valovi-ancy-friz-sarajevo.webp', caption: 'Topli bakreni valovi', alt: 'Duga valovita kosa u toplim bakrenim tonovima u salonu Ancy Friz u Sarajevu', height: 994 },
  { src: '/images/GalleryPage/duga-kosa-balayage-zlatno-plava-ancy-friz-sarajevo.webp', caption: 'Balayage', alt: 'Duga zlatno-plava kosa s balayage preljevima u salonu Ancy Friz u Sarajevu', height: 992 },
  { src: '/images/GalleryPage/duga-kosa-smedi-valovi-ancy-friz-sarajevo.webp', caption: 'Smeđi valovi', alt: 'Duga smeđa valovita kosa s toplim nijansama u salonu Ancy Friz u Sarajevu', height: 973 },
  { src: '/images/GalleryPage/duga-ravna-kosa-pepeljasto-smeda-ancy-friz-sarajevo.webp', caption: 'Ravna pepeljasto smeđa', alt: 'Duga ravna kosa u pepeljasto smeđoj nijansi u salonu Ancy Friz u Sarajevu', height: 981 },
  { src: '/images/GalleryPage/duga-kosa-bakreni-valovi-sjaj-ancy-friz-sarajevo.webp', caption: 'Bakreni sjaj', alt: 'Duga kosa s bakrenim valovima i sjajem u salonu Ancy Friz u Sarajevu', height: 996 },
  { src: '/images/GalleryPage/upletena-kosa-crna-pungla-ancy-friz-sarajevo.webp', caption: 'Upletanje', alt: 'Ženska frizura s crnom punđom u salonu Ancy Friz u Sarajevu', height: 990 },
  { src: '/images/GalleryPage/polu-upletena-kosa-smedi-kovrci-ancy-friz-sarajevo.webp', caption: 'Polu-upletena frizura', alt: 'Polu-upletena smeđa kosa s kovrčama u salonu Ancy Friz u Sarajevu', height: 987 },
  { src: '/images/GalleryPage/pletenica-upletanje-smeda-kosa-ancy-friz-sarajevo.webp', caption: 'Pletenica', alt: 'Smeđa kosa upletena u pletenicu za svečani izgled u salonu Ancy Friz u Sarajevu', height: 983 },
  { src: '/images/GalleryPage/duga-kosa-karamel-bakreni-valovi-ancy-friz-sarajevo.webp', caption: 'Karamel valovi', alt: 'Duga kosa u karamel i bakrenim valovima u salonu Ancy Friz u Sarajevu', height: 926 },
  { src: '/images/GalleryPage/duga-kosa-platinasto-plava-ravna-ancy-friz-sarajevo.webp', caption: 'Platinasto plava', alt: 'Duga ravna kosa u platinasto plavoj nijansi u salonu Ancy Friz u Sarajevu', height: 992 },
  { src: '/images/GalleryPage/duga-kosa-roza-valovi-ancy-friz-sarajevo.webp', caption: 'Roza valovi', alt: 'Duga valovita kosa u roza nijansi u salonu Ancy Friz u Sarajevu', height: 987 },
  { src: '/images/GalleryPage/duga-kosa-crveno-smeda-ravna-ancy-friz-sarajevo.webp', caption: 'Crveno smeđa', alt: 'Duga ravna kosa u crveno smeđoj nijansi u salonu Ancy Friz u Sarajevu', height: 987 },
  { src: '/images/GalleryPage/duga-ravna-kosa-smeda-osmijeh-ancy-friz-sarajevo.webp', caption: 'Ravna smeđa', alt: 'Žena s dugom ravnom smeđom kosom u salonu Ancy Friz u Sarajevu', height: 979 },
  { src: '/images/GalleryPage/duga-kosa-smeda-sjajna-ancy-friz-sarajevo.webp', caption: 'Smeđa sjajna', alt: 'Duga sjajna smeđa kosa u salonu Ancy Friz u Sarajevu', height: 1066 },
  { src: '/images/GalleryPage/duga-ravna-plava-kosa-pozadi-ancy-friz-sarajevo.webp', caption: 'Plava ravna', alt: 'Duga ravna plava kosa, pogled sa leđa, u salonu Ancy Friz u Sarajevu', height: 1066 },
  { src: '/images/GalleryPage/upletena-frizura-ukrasi-za-kosu-ancy-friz-sarajevo.webp', caption: 'Svečana upletena frizura', alt: 'Svečana upletena frizura s ukrasima za kosu u salonu Ancy Friz u Sarajevu', height: 1066 },
  { src: '/images/GalleryPage/duga-plava-ravna-kosa-sjaj-ancy-friz-sarajevo.webp', caption: 'Plava sjaj', alt: 'Duga plava ravna kosa sa sjajem u salonu Ancy Friz u Sarajevu', height: 990 },
  { src: '/images/GalleryPage/duga-plava-valovita-kosa-pramenovi-ancy-friz-sarajevo.webp', caption: 'Plavi pramenovi', alt: 'Duga plava valovita kosa s pramenovima u salonu Ancy Friz u Sarajevu', height: 972 },
];

const LIGHTBOX_ITEMS = PHOTOS.map((photo) => ({ ...photo, width: 800 }));

const HERO_PHOTO = { src: '/images/GalleryPage/duga-valovita-balayage-kosa-zena-ancy-friz-sarajevo.webp', alt: 'Žena s dugom valovitom balayage kosom u toplim zlatnim nijansama, u kremastoj jakni, Ancy Friz Sarajevo', width: 900, height: 1125 };

const GalleryPage = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const triggerRef = useRef(null);

  const open = (index, event) => {
    triggerRef.current = event.currentTarget;
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const prev = useCallback(() => {
    setOpenIndex((i) => (i === null ? null : (i + PHOTOS.length - 1) % PHOTOS.length));
  }, []);

  const next = useCallback(() => {
    setOpenIndex((i) => (i === null ? null : (i + 1) % PHOTOS.length));
  }, []);

  return (
    <ReducedMotionProvider>
          <Meta
      title="Galerija frizura i boja – Ancy Friz salon u Sarajevu"
      description="Pogledajte naš rad: balayage, farbanje, šišanje i upletanje za žene i muškarce u frizerskom salonu Ancy Friz u Sarajevu. Savjetujemo prije svake usluge."
    />
      <PageLayout>
        <PageSection tone='light' labelledBy='gallery-hero-title'>
          <div className='hp-intro-split'>
            <Reveal className='hp-stack'>
              <Paragraph variant='eyebrow'>Galerija · Sarajevo</Paragraph>
              <Heading level={1} id='gallery-hero-title'>Naš rad u fotografijama.</Heading>
              <Paragraph variant='lead'>
                Balayage, farbanje, šišanje i upletanje iz našeg salona u Sarajevu. Svaka frizura nastaje nakon savjetovanja.
              </Paragraph>
            </Reveal>
            <div className='hp-media'>
              <img
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                width={HERO_PHOTO.width}
                height={HERO_PHOTO.height}
                loading='eager'
                decoding='async'
              />
            </div>
          </div>
        </PageSection>

        <PageSection tone='cream' labelledBy='gallery-grid-title'>
          <SectionHeader
            titleId='gallery-grid-title'
            eyebrow='Radovi iz salona'
            title='Odabrane frizure iz našeg salona.'
            lead='Pogledajte boje, šišanja i upletanja koje smo napravili za naše klijentkinje i klijente.'
          />
          <ul className='hp-gallery-grid'>
            {PHOTOS.map((photo, index) => (
              <li key={photo.src} className='hp-gallery-grid__item'>
                <Reveal className='hp-gallery-grid__reveal'>
                  <figure className='hp-gallery-card'>
                    <button
                      type='button'
                      className='hp-gallery-open'
                      aria-label={`Povećaj fotografiju: ${photo.caption}`}
                      onClick={(event) => open(index, event)}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={800}
                        height={photo.height}
                        loading='lazy'
                        decoding='async'
                      />
                    </button>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </PageSection>
      </PageLayout>

      <Lightbox
        items={LIGHTBOX_ITEMS}
        index={openIndex}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />
    </ReducedMotionProvider>
  );
};

export default GalleryPage;
