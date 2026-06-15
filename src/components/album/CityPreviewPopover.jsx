import PhotoTile from './PhotoTile.jsx';

export default function CityPreviewPopover({ place, position }) {
  if (!place || !position) return null;

  const previewPhoto = place.photos[0];

  return (
    <div className="city-preview-popover photo-only" style={{ left: position.x, top: position.y }}>
      <div className="preview-title">
        <span>精选照片</span>
        <strong>{place.cityName}</strong>
      </div>
      <PhotoTile photo={previewPhoto} place={place} />
    </div>
  );
}
