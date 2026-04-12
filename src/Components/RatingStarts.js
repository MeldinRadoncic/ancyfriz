import React from 'react';
import { FaStar } from 'react-icons/fa';

const RatingStars = ({ rating }) => {
    // Ensuring rating is a number between 0 and 5
    const validRating = Math.min(Math.max(Math.floor(rating), 0), 5);

    // Create an array of stars based on rating
    const stars = Array.from({ length: validRating }, (_, i) => (
        <FaStar key={i} color="gold" size={16} className='w-4 h-4 sm:w-4 sm:h-4 md:w-5 md:h-5' />
    ));

    return <div className='flex justify-center gap-1 sm:gap-1.5'>{stars}</div>;
};

export default RatingStars;
