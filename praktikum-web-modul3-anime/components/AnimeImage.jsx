// components/AnimeImage.jsx
'use client';

import { useState } from 'react';

export default function AnimeImage({ src, alt, className = '', style = {} }) {
  const [imgSrc, setImgSrc] = useState(src || '/placeholder-anime.svg');
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc('/placeholder-anime.svg');
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      onError={handleError}
    />
  );
}

