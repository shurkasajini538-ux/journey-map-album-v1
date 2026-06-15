import { useEffect, useMemo, useState } from 'react';
import AlbumSidebar from './AlbumSidebar.jsx';
import ChinaMapView from './ChinaMapView.jsx';
import CityGallery from './CityGallery.jsx';
import GlassPanel from './GlassPanel.jsx';
import HomeView from './HomeView.jsx';
import PlaceholderView from './PlaceholderView.jsx';
import ProvinceMapView from './ProvinceMapView.jsx';
import { albumSections, getPlaceByCity, getPlaceByProvince } from '../../data/albumData.js';

function parseHash() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);

  if (parts[0] !== 'album') return { view: 'home' };
  if (!parts[1]) return { view: 'home' };
  if (['location', 'time', 'type'].includes(parts[1])) return { view: parts[1] };
  if (parts[1] !== 'map') return { view: 'home' };
  if (parts[2] === 'province' && parts[3]) return { view: 'map', level: 'province', provinceId: parts[3], selectedCityId: parts[5] };
  if (parts[2] === 'city' && parts[3]) return { view: 'map', level: 'city', cityId: parts[3] };
  return { view: 'map', level: 'china' };
}

function pushRoute(path) {
  window.location.hash = path;
}

function getTitle(route) {
  if (route.view === 'home') return '我的相册';
  if (route.view === 'map') return '地图相册';
  return albumSections.find((section) => section.id === route.view)?.label ?? '我的相册';
}

export default function AlbumLayout() {
  const [route, setRoute] = useState(parseHash);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/album');
    }

    function syncRoute() {
      setRoute(parseHash());
    }

    window.addEventListener('hashchange', syncRoute);
    syncRoute();
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const title = getTitle(route);
  const content = useMemo(() => {
    if (route.view === 'home') return <HomeView />;
    if (route.view !== 'map') return <PlaceholderView title={title} />;
    if (route.level === 'city') {
      const place = getPlaceByCity(route.cityId);
      return <CityGallery cityId={route.cityId} onBack={() => pushRoute(`/album/map/province/${place?.provinceId ?? ''}`)} />;
    }
    if (route.level === 'province') {
      return (
        <ProvinceMapView
          provinceId={route.provinceId}
          onBack={() => pushRoute('/album/map')}
          onOpenCity={(cityId) => pushRoute(`/album/map/city/${cityId}`)}
        />
      );
    }
    return <ChinaMapView onOpenProvince={(provinceId) => getPlaceByProvince(provinceId) && pushRoute(`/album/map/province/${provinceId}`)} />;
  }, [route, title]);

  function handleNavigate(sectionId) {
    if (sectionId === 'map') {
      pushRoute('/album/map');
      return;
    }
    pushRoute(`/album/${sectionId}`);
  }

  return (
    <main className="album-page">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <GlassPanel className="album-shell">
        <AlbumSidebar title={title} route={route} onNavigate={handleNavigate} />
        <section className="album-content" aria-label={title}>
          {content}
        </section>
      </GlassPanel>
    </main>
  );
}
