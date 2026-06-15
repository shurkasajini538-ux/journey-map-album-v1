import { GalleryHorizontal, Layers3 } from 'lucide-react';

export default function GalleryModeToggle({ mode, onChange }) {
  return (
    <div className="gallery-toggle" aria-label="图库显示方式">
      <button className={mode === 'grid' ? 'is-active' : ''} type="button" onClick={() => onChange('grid')} title="平铺">
        <GalleryHorizontal size={18} />
        <span>平铺</span>
      </button>
      <button className={mode === 'stack' ? 'is-active' : ''} type="button" onClick={() => onChange('stack')} title="重叠">
        <Layers3 size={18} />
        <span>重叠</span>
      </button>
    </div>
  );
}
