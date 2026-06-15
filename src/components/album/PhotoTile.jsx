import { useState } from 'react';

export default function PhotoTile({ photo, place, index = 0, stacked = false }) {
  const [failed, setFailed] = useState(false);
  const style = {
    '--tile-gradient': place.coverColor,
    '--stack-index': index,
  };

  return (
    <figure className={`photo-tile ${stacked ? 'is-stacked' : ''}`} style={style}>
      {!failed && photo.src ? (
        <img src={photo.src} alt={photo.title} onError={() => setFailed(true)} />
      ) : (
        <div className="photo-placeholder" aria-label={photo.title}>
          <span>{place.cityName}</span>
          <strong>{photo.title}</strong>
        </div>
      )}
      <figcaption>{photo.title}</figcaption>
    </figure>
  );
}
