import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FaArrowLeft, FaArrowRight, FaPause, FaPlay } from 'react-icons/fa';
import Button from './Button';
import { useReducedMotion } from 'framer-motion';
import { SiteText } from '../../AppData/Data';

const AUTOPLAY_MS = 5000;

// Reusable horizontal carousel with autoplay. Slides are passed as children.
// - Autoplays one slide every 5 s, loops back to the start at the end.
// - Pauses on hover and focus, and has a pause/play button (WCAG 2.2.2).
// - Autoplay is off when the visitor prefers reduced motion.
// - Native scroll-snap keeps swipe, trackpad, scrollbar and keyboard working.
const Carousel = ({ label, children }) => {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const autoplayOn = !paused && !hovered && !focused && !reduceMotion;

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  }, []);

  const slideStep = () => {
    const el = trackRef.current;
    if (!el) return 0;
    const slide = el.querySelector('.carousel__slide');
    return (slide ? slide.offsetWidth : el.clientWidth * 0.8) + 24;
  };

  const scrollByPage = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * slideStep(), behavior: 'smooth' });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // Autoplay: advance one slide, or return to the start at the end
  useEffect(() => {
    if (!autoplayOn) return undefined;
    const timer = setInterval(() => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= max - 4) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: slideStep(), behavior: 'smooth' });
      }
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [autoplayOn]);

  const showPause = !reduceMotion;

  return (
    <div className='carousel'>
      <div className='carousel__controls'>
        {showPause && (
          <Button
            variant='round'
            onClick={() => setPaused((value) => !value)}
            ariaLabel={paused ? SiteText.carousel.play : SiteText.carousel.pause}
            aria-pressed={paused}
          >
            {paused ? <FaPlay aria-hidden='true' /> : <FaPause aria-hidden='true' />}
          </Button>
        )}
        <Button
          variant='round'
          onClick={() => scrollByPage(-1)}
          disabled={!canPrev}
          ariaLabel={SiteText.carousel.prev}
        >
          <FaArrowLeft aria-hidden='true' />
        </Button>
        <Button
          variant='round'
          onClick={() => scrollByPage(1)}
          disabled={!canNext}
          ariaLabel={SiteText.carousel.next}
        >
          <FaArrowRight aria-hidden='true' />
        </Button>
      </div>

      <ul
        ref={trackRef}
        className='carousel__track'
        role='region'
        aria-label={label}
        aria-roledescription='carousel'
        tabIndex={0}
        onScroll={updateEdges}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        {React.Children.map(children, (child) => (
          <li className='carousel__slide'>{child}</li>
        ))}
      </ul>
    </div>
  );
};

export default Carousel;
