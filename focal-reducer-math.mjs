// Focal reducer / teleconverter maths. Ideal optics: glass loss is not included.
const round2 = (n) => Math.floor((n + 1e-9) * 100 + 0.5) / 100;

export function focalReducer({ focalLength, fNumber, ratio, crop = 1 }) {
  return {
    focalLength: round2(focalLength * ratio),
    fNumber: round2(fNumber * ratio),
    equivalentFocalLength: round2(focalLength * ratio * crop),
    equivalentFNumber: round2(fNumber * ratio * crop),
    combinedCrop: Math.round(crop * ratio * 1000) / 1000,
    stopsGained: Math.round(-2 * Math.log2(ratio) * 100) / 100,
  };
}
