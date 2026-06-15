import { useMemo, useRef, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { Minus, Plus } from 'lucide-react';
import { clampOffset, getSvgPoint, zoomTowardPoint } from './mapTransform.js';
import useGeoJson from './useGeoJson.js';
import { getPlaceByProvince, provinceNameToId, visitedPlaces } from '../../data/albumData.js';

const visitedProvinceIds = new Set(visitedPlaces.map((place) => place.provinceId));
const viewBox = { width: 930, height: 940 };

export default function ChinaMapView({ onOpenProvince }) {
  const chinaGeo = useGeoJson('/maps/china-provinces.json');
  const [hovered, setHovered] = useState(null);
  const svgRef = useRef(null);
  const dragRef = useRef(null);
  const [transform, setTransform] = useState({
    scale: 1,
    offset: { x: 0, y: 0 },
  });

  const { scale, offset } = transform;

  const map = useMemo(() => {
    if (!chinaGeo) return null;
    const features = chinaGeo.features.filter((feature) => feature.properties.name);
    const featureCollection = { ...chinaGeo, features };
    const projection = geoMercator().fitExtent(
      [
        [52, 38],
        [878, 890],
      ],
      featureCollection,
    );
    const path = geoPath(projection);
    return { features, path };
  }, [chinaGeo]);

  const activePlace = useMemo(() => (hovered ? getPlaceByProvince(hovered) : null), [hovered]);

  function zoomAtPoint(nextScale, point) {
    setTransform((prev) =>
      zoomTowardPoint({
        currentScale: prev.scale,
        nextScale,
        offset: prev.offset,
        point,
        viewBox,
        minScale: 0.72,
        maxScale: 5,
        shouldClamp: true,
      }),
    );
  }

  function handleWheel(event) {
    event.preventDefault();
    event.stopPropagation();

    const point = getSvgPoint(event, svgRef.current, viewBox);
    const factor = Math.exp(-event.deltaY * 0.00085);

    setTransform((prev) =>
      zoomTowardPoint({
        currentScale: prev.scale,
        nextScale: prev.scale * factor,
        offset: prev.offset,
        point,
        viewBox,
        minScale: 0.72,
        maxScale: 5,
        shouldClamp: true,
      }),
    );
  }

  function beginDrag(event) {
    if (event.button !== 0) return;

    const point = getSvgPoint(event, svgRef.current, viewBox);
    const provinceId = event.target.closest?.('[data-province-id]')?.dataset.provinceId;

    dragRef.current = {
      pointerId: event.pointerId,
      startPoint: point,
      startOffset: offset,
      startClient: { x: event.clientX, y: event.clientY },
      provinceId,
      moved: false,
    };

    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function moveDrag(event) {
    if (!dragRef.current) return;

    const point = getSvgPoint(event, svgRef.current, viewBox);
    const { startPoint, startOffset, startClient } = dragRef.current;
    const distance = Math.hypot(event.clientX - startClient.x, event.clientY - startClient.y);
    if (distance > 4) {
      dragRef.current.moved = true;
    }

    const nextOffset = {
      x: startOffset.x + (point.x - startPoint.x),
      y: startOffset.y + (point.y - startPoint.y),
    };

    setTransform((prev) => ({
      ...prev,
      offset: clampOffset(nextOffset, prev.scale, viewBox),
    }));
  }

  function endDrag(event) {
    const drag = dragRef.current;
    if (dragRef.current?.pointerId === event.pointerId) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }

    dragRef.current = null;

    if (drag?.provinceId && !drag.moved) {
      onOpenProvince(drag.provinceId);
    }
  }

  return (
    <div
      className="map-stage"
      onPointerLeave={() => {
        dragRef.current = null;
        setHovered(null);
      }}
    >
      <div className="map-toolbar">
        <button type="button" title="缩小" onClick={() => zoomAtPoint(scale / 1.18, { x: viewBox.width / 2, y: viewBox.height / 2 })}>
          <Minus size={17} />
        </button>
        <span>{Math.round(scale * 100)}%</span>
        <button type="button" title="放大" onClick={() => zoomAtPoint(scale * 1.18, { x: viewBox.width / 2, y: viewBox.height / 2 })}>
          <Plus size={17} />
        </button>
      </div>

      <svg
        ref={svgRef}
        className="china-map"
        viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
        role="img"
        aria-label="中国地图相册"
        onWheel={handleWheel}
        onPointerDown={beginDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <defs>
          <filter id="provinceGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform={`matrix(${scale} 0 0 ${scale} ${offset.x} ${offset.y})`}>
          {map ? (
            map.features.map((feature) => {
              const provinceId = provinceNameToId[feature.properties.name];
              const visited = provinceId && visitedProvinceIds.has(provinceId);
              return (
                <path
                  key={feature.properties.adcode}
                  data-province-id={visited ? provinceId : undefined}
                  d={map.path(feature)}
                  className={`province-shape ${visited ? 'is-visited' : ''}`}
                  filter={hovered === provinceId && visited ? 'url(#provinceGlow)' : undefined}
                  onMouseEnter={() => setHovered(provinceId ?? null)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => visited && onOpenProvince(provinceId)}
                >
                  <title>{feature.properties.name}</title>
                </path>
              );
            })
          ) : (
            <text x="465" y="470" className="map-loading">
              地图加载中
            </text>
          )}
        </g>
      </svg>

      <div className="map-info">
        <span>{activePlace ? activePlace.provinceName : '中国地图'}</span>
        <strong>{activePlace ? activePlace.cityName : '已去过的省份会以浅色显示'}</strong>
      </div>
    </div>
  );
}
