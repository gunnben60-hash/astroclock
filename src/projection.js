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
