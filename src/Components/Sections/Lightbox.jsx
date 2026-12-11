import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import { motion as motionTokens } from '../../styles/styles';
import { LightboxText } from '../../AppData/Data';

// Photo zoom window. It opens on top of the page, so the visitor never leaves the site.
// Esc closes it, the arrow keys move between photos, and a click on the dark backdrop closes it.
const Lightbox = ({ items, index, onClose, onPrev, onNext }) => {
  const closeRef = useRef(null);
  const isOpen = index !== null && index !== undefined;

  useEffect(() => {
    if (!isOpen) return undefined;
    document.documentElement.classList.add('hp-scroll-lock');
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('hp-scroll-lock');
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  const transition = { duration: motionTokens.duration.fast, ease: motionTokens.ease };
  const item = isOpen ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key='lightbox'
          className='hp-lightbox'
          role='dialog'
          aria-modal='true'
          aria-label={item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={transition}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type='button'
            className='hp-lightbox__btn hp-lightbox__close'
            aria-label={LightboxText.close}
            onClick={(event) => { event.stopPropagation(); onClose(); }}
          >
            <FaTimes aria-hidden='true' />
          </button>

          <button
            type='button'
            className='hp-lightbox__btn hp-lightbox__nav hp-lightbox__nav--prev'
            aria-label={LightboxText.prev}
            onClick={(event) => { event.stopPropagation(); onPrev(); }}
          >
            <FaChevronLeft aria-hidden='true' />
          </button>

          <motion.figure
            key={item.src}
            className='hp-lightbox__figure'
            onClick={(event) => event.stopPropagation()}
            initial={{ opacity: 0, y: motionTokens.revealOffset }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition}
          >
            <img src={item.src} alt={item.alt} width={item.width} height={item.height} decoding='async' />
            <figcaption>{item.caption}</figcaption>
          </motion.figure>

          <button
            type='button'
            className='hp-lightbox__btn hp-lightbox__nav hp-lightbox__nav--next'
            aria-label={LightboxText.next}
            onClick={(event) => { event.stopPropagation(); onNext(); }}
          >
            <FaChevronRight aria-hidden='true' />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
