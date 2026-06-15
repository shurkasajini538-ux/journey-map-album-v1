import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import GalleryModeToggle from './GalleryModeToggle.jsx';
import PhotoTile from './PhotoTile.jsx';
import { getPlaceByCity } from '../../data/albumData.js';

export default function CityGallery({ cityId, onBack }) {
  const [mode, setMode] = useState('grid');
  const [columns, setColumns] = useState(3);
  const galleryRef = useRef(null);
  const place = getPlaceByCity(cityId);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || mode !== 'grid') return undefined;

    function handleWheel(event) {
      if (!event.ctrlKey) return;
      event.preventDefault();
      setColumns((value) => {
        const next = event.deltaY < 0 ? value - 1 : value + 1;
        return Math.min(6, Math.max(2, next));
      });
    }

    gallery.addEventListener('wheel', handleWheel, { passive: false });
    return () => gallery.removeEventListener('wheel', handleWheel);
  }, [mode]);

  if (!place) return null;

  return (
    <div className="city-gallery" ref={galleryRef}>
      <header className="gallery-header">
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>返回省份视图</span>
        </button>
        <div>
          <span>{place.provinceName}</span>
          <h2>{place.cityName}</h2>
        </div>
        <GalleryModeToggle mode={mode} onChange={setMode} />
      </header>

      <div className={mode === 'grid' ? 'gallery-grid' : 'gallery-stack'} style={{ '--gallery-columns': columns }}>
        {place.photos.map((photo, index) => (
          <PhotoTile key={photo.id} photo={photo} place={place} index={index} stacked={mode === 'stack'} />
        ))}
      </div>
    </div>
  );
}
