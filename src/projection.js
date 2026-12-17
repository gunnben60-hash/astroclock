export const OBLIQUITY_DEGREES = 23.43928;
export const OBLIQUITY_RADIANS = OBLIQUITY_DEGREES * Math.PI / 180;
const OUTER_TROPIC_RADIUS = 272;
export const EQUATOR_RADIUS = OUTER_TROPIC_RADIUS
  / Math.tan(Math.PI / 4 + OBLIQUITY_RADIANS / 2);

export function projectDeclination(declinationDegrees) {
  return EQUATOR_RADIUS * Math.tan(Math.PI / 4 + declinationDegrees * Math.PI / 360);
}

export function declinationForRadius(radius) {
  return (2 * Math.atan(radius / EQUATOR_RADIUS) - Math.PI / 2) * 180 / Math.PI;
}

export function projectAltitudeLine(latitude, altitude) {
  const sinLatitude = Math.sin(latitude);
  const cosLatitude = Math.cos(latitude);
  const sinAltitude = Math.sin(altitude);
  const difference = sinLatitude - sinAltitude;

  // Near the projection pole the circle is indistinguishable from a line on the dial,
  // while its distant center would lose canvas rendering precision.
  if (Math.abs(difference) < 0.0001) {
    return {
      type: "line",
      y: -EQUATOR_RADIUS * (sinLatitude + sinAltitude) / (2 * cosLatitude),
    };
  }

  return {
    type: "circle",
    centerY: EQUATOR_RADIUS * cosLatitude / difference,
    radius: EQUATOR_RADIUS * Math.cos(altitude) / Math.abs(difference),
  };
}

export function clipAltitudeLine(shape, dialRadius) {
  if (shape.type === "line") {
    if (Math.abs(shape.y) >= dialRadius) return null;
    return {
      ...shape,
      halfLength: Math.sqrt(dialRadius ** 2 - shape.y ** 2),
    };
  }

  const distance = Math.abs(shape.centerY);
  if (distance + shape.radius <= dialRadius) {
    return { ...shape, startAngle: 0, endAngle: Math.PI * 2 };
  }
  if (Math.abs(distance - shape.radius) >= dialRadius) return null;

  const intersectionY = (dialRadius ** 2
    + (distance - shape.radius) * (distance + shape.radius))
    / (2 * shape.centerY);
  const intersectionX = Math.sqrt(Math.max(0, dialRadius ** 2 - intersectionY ** 2));
  const rightAngle = Math.atan2(intersectionY - shape.centerY, intersectionX);
  const leftAngle = Math.atan2(intersectionY - shape.centerY, -intersectionX);
  const startAngle = shape.centerY > 0 ? leftAngle : rightAngle;
  let endAngle = shape.centerY > 0 ? rightAngle : leftAngle;
  if (endAngle < startAngle) endAngle += Math.PI * 2;
  return { ...shape, startAngle, endAngle };
}

export function altitudeArcPoints(shape) {
  // Limit each chord's deviation from the circle to 0.05 canvas pixels.
  const maxAngle = Math.min(
    Math.PI / 90,
    2 * Math.acos(Math.max(-1, 1 - 0.05 / shape.radius)),
  );
  const count = Math.ceil((shape.endAngle - shape.startAngle) / maxAngle);
  return Array.from({ length: count + 1 }, (_, index) => {
    const angle = shape.startAngle + (shape.endAngle - shape.startAngle) * index / count;
    return {
      x: shape.radius * Math.cos(angle),
      y: shape.centerY + shape.radius * Math.sin(angle),
    };
  });
}
