import { useState } from 'react';
import blankImage from '../../assets/images/404.svg'

export const ImageComponent = (props) => {
  const { src, alt } = props
  const [imageLoadError, setImageLoadError] = useState(false);

  const handleImageLoad = () => {
    // Gambar berhasil dimuat, tidak ada kesalahan
    setImageLoadError(false);
  };

  const handleImageError = () => {
    // Terjadi kesalahan saat memuat gambar
    setImageLoadError(true);
  }

  return (
    <div>
      {imageLoadError ? (
        <img src={blankImage} alt={alt} />
      ) : (
        <img
          src={src}
          alt={alt}
          onLoad={handleImageLoad}
          onError={handleImageError}
        />
      )}
    </div>
  );
};