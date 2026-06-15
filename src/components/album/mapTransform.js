export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function getSvgPoint(event, svg, viewBox) {
  if (!svg) {
    return {
      x: viewBox.width / 2,
      y: viewBox.height / 2,
    };
  }

  if (svg.createSVGPoint && svg.getScreenCTM()) {
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;

    const transformed = point.matrixTransform(svg.getScreenCTM().inverse());

    return {
      x: clamp(transformed.x, 0, viewBox.width),
      y: clamp(transformed.y, 0, viewBox.height),
    };
  }

  const rect = svg.getBoundingClientRect();

  return {
    x: clamp(((event.clientX - rect.left) / rect.width) * viewBox.width, 0, viewBox.width),
    y: clamp(((event.clientY - rect.top) / rect.height) * viewBox.height, 0, viewBox.height),
  };
}

export function clampOffset(offset, scale, viewBox) {
  if (scale <= 1) {
    return {
      x: (viewBox.width * (1 - scale)) / 2,
      y: (viewBox.height * (1 - scale)) / 2,
    };
  }

  const minX = viewBox.width * (1 - scale);
  const minY = viewBox.height * (1 - scale);

  return {
    x: clamp(offset.x, minX, 0),
    y: clamp(offset.y, minY, 0),
  };
}

export function zoomTowardPoint({
  currentScale,
  nextScale,
  offset,
  point,
  viewBox,
  minScale,
  maxScale,
  shouldClamp = true,
}) {
  const scale = clamp(Number(nextScale.toFixed(3)), minScale, maxScale);
  const ratio = scale / currentScale;

  const nextOffset = {
    x: point.x - (point.x - offset.x) * ratio,
    y: point.y - (point.y - offset.y) * ratio,
  };

  return {
    scale,
    offset: shouldClamp ? clampOffset(nextOffset, scale, viewBox) : nextOffset,
  };
}
