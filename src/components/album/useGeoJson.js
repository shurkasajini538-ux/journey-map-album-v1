import { useEffect, useState } from 'react';

const cache = new Map();

function reverseRing(ring) {
  return [...ring].reverse();
}

function normalizeGeometry(geometry) {
  if (!geometry) return geometry;
  if (geometry.type === 'Polygon') {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map(reverseRing),
    };
  }

  if (geometry.type === 'MultiPolygon') {
    return {
      ...geometry,
      coordinates: geometry.coordinates.map((polygon) => polygon.map(reverseRing)),
    };
  }

  return geometry;
}

function normalizeGeoJson(data) {
  if (!data?.features) return data;
  return {
    ...data,
    features: data.features.map((feature) => ({
      ...feature,
      geometry: normalizeGeometry(feature.geometry),
    })),
  };
}

export default function useGeoJson(url) {
  const [geoJson, setGeoJson] = useState(() => cache.get(url) ?? null);

  useEffect(() => {
    let cancelled = false;
    if (!url) {
      setGeoJson(null);
      return undefined;
    }

    if (cache.has(url)) {
      setGeoJson(cache.get(url));
      return undefined;
    }

    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Failed to load map data: ${url}`);
        return response.json();
      })
      .then((data) => {
        const normalized = normalizeGeoJson(data);
        cache.set(url, normalized);
        if (!cancelled) setGeoJson(normalized);
      })
      .catch(() => {
        if (!cancelled) setGeoJson(null);
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return geoJson;
}
