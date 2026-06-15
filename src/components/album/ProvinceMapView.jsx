import { useMemo, useRef, useState } from 'react';
import { geoMercator, geoPath } from 'd3-geo';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import CityPreviewPopover from './CityPreviewPopover.jsx';
import { clampOffset, getSvgPoint, zoomTowardPoint } from './mapTransform.js';
import useGeoJson from './useGeoJson.js';
import { cityMap, getPlaceByCity, getPlaceByProvince, provinceMapFiles } from '../../data/albumData.js';

const viewBox = { width: 900, height: 820 };

export default function ProvinceMapView({ provinceId, onBack, onOpenCity }) {
  const place = getPlaceByProvince(provinceId);
  const provinceGeo = useGeoJson(provinceMapFiles[provinceId]);
  const cities = cityMap[provinceId] ?? [];
  const [hoveredCityId, setHoveredCityId] = useState(null);
  const svgRef = useRef(null);
  const dragRef = useRef(null);
  const [transform, setTransform] = useState({
    scale: 1,
    offset: { x: 0, y: 0 },
  });

  const { scale, offset } = transform;

  const map = useMemo(() => {
    if (!provinceGeo) return null;
    const projection = geoMercator().fitExtent(
      [
        [86, 84],
        [810, 780],
      ],
      provinceGeo,
    );
    const path = geoPath(projection);
    return { projection, path };
  }, [provinceGeo]);

  const cityPoints = useMemo(() => {
    if (!map) return [];
    return cities
      .map((city) => {
        const point = map.projection(city.coordinate);
        if (!point) return null;
        return { ...city, x: point[0], y: point[1] };
      })
      .filter(Boolean);
  }, [cities, map]);

  const hoveredCity = cityPoints.find((city) => city.id === hoveredCityId);
  const hoveredPlace = hoveredCityId ? getPlaceByCity(hoveredCityId) : null;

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
    const cityId = event.target.closest?.('[data-city-id]')?.dataset.cityId;

    dragRef.current = {
      pointerId: event.pointerId,
      startPoint: point,
      startOffset: offset,
      startClient: { x: event.clientX, y: event.clientY },
      cityId,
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

    if (drag?.cityId && !drag.moved) {
      onOpenCity(drag.cityId);
    }
  }

  if (!place) return null;

  return (
    <div className="province-view">
      <button className="back-button" type="button" onClick={onBack}>
        <ArrowLeft size={18} />
        <span>返回中国地图</span>
      </button>

      <div
        className="province-map-shell"
        onPointerLeave={() => {
          dragRef.current = null;
          setHoveredCityId(null);
        }}
      >
        <div className="map-toolbar province-toolbar">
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
          className="province-map"
          viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
          role="img"
          aria-label={`${place.provinceName}地图`}
          onWheel={handleWheel}
          onPointerDown={beginDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <g transform={`matrix(${scale} 0 0 ${scale} ${offset.x} ${offset.y})`}>
            {map ? (
              <>
                {provinceGeo.features.map((feature) => (
                  <path key={feature.properties.adcode} className="province-region" d={map.path(feature)}>
                    <title>{feature.properties.name}</title>
                  </path>
                ))}

                {cityPoints.map((city) => (
                  <g
                    key={city.id}
                    data-city-id={city.id}
                    className="city-point"
                    onMouseEnter={() => setHoveredCityId(city.id)}
                    onMouseLeave={() => setHoveredCityId(null)}
                    onClick={() => onOpenCity(city.id)}
                  >
                    <circle className="city-point-halo" cx={city.x} cy={city.y} r="13" />
                    <circle className="city-point-core" cx={city.x} cy={city.y} r="7" />
                  </g>
                ))}
              </>
            ) : (
              <text x="450" y="410" className="map-loading">
                省份地图加载中
              </text>
            )}
          </g>
        </svg>

        <div className="province-copy">
          <span>省份视图</span>
          <h2>{place.provinceName}</h2>
          <p>鼠标靠近去过的城市查看精选照片，点击城市进入完整图库。</p>
        </div>

        <CityPreviewPopover
          place={hoveredPlace}
          position={hoveredCity ? { x: `min(${hoveredCity.x + 32}px, calc(100% - 300px))`, y: `${Math.max(92, hoveredCity.y - 132)}px` } : null}
        />
      </div>
    </div>
  );
}
