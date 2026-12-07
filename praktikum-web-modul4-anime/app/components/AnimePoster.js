'use client';

import { useEffect, useState } from 'react';

export default function AnimePoster({ src, alt, className = 'polaroid-img', style = {} }) {
  const [imgSrc, setImgSrc] = useState(src || '/posters/default.svg');
  const [gagal, setGagal] = useState(false);

  useEffect(() => {
    setImgSrc(src || '/posters/default.svg');
    setGagal(false);
  }, [src]);

  const tanganiError = () => {
    if (!gagal) {
      setGagal(true);
      setImgSrc('/posters/default.svg');
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      style={style}
      onError={tanganiError}
    />
  );
}
