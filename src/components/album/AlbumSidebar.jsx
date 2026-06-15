import { albumSections } from '../../data/albumData.js';

export default function AlbumSidebar({ title, route, onNavigate }) {
  const activeSectionId = route.view === 'home' ? null : route.view;
  const visibleSections = activeSectionId ? albumSections.filter((section) => section.id !== activeSectionId) : albumSections;

  return (
    <aside className="album-sidebar" aria-label="相册导航">
      <div className="section-title-card">
        <span>当前板块</span>
        <strong>{title}</strong>
      </div>

      <nav className="section-list-card">
        {visibleSections.map((section) => (
          <button
            key={section.id}
            className={`section-link ${route.view === section.id ? 'is-active' : ''}`}
            type="button"
            onClick={() => onNavigate(section.id)}
          >
            <span>{section.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
