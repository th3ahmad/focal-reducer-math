# focal-reducer-math

A small JavaScript function and a CSV table for speed booster (focal reducer) and crop factor maths.

## Use

```js
import { focalReducer } from "./focal-reducer-math.mjs";

focalReducer({ focalLength: 50, fNumber: 1.8, ratio: 0.71, crop: 1.5 });
// {
//   focalLength: 35.5,
//   fNumber: 1.28,
//   equivalentFocalLength: 53.25,
//   equivalentFNumber: 1.92,
//   combinedCrop: 1.065,
//   stopsGained: 0.99
// }
```

`crop` is optional and defaults to 1. A ratio above 1 works for teleconverters.

## Formulas

- Focal length = lens focal length × ratio
- f-number = lens f-number × ratio
- Full-frame equivalent = result × crop factor
- Stops gained = −2 × log2(ratio)

Results assume ideal optics. Real adapters lose a little light in the glass.

## CSV

`effective-aperture-table.csv` lists the effective f-number for nine common apertures at 0.71x, 0.64x and 0.58x.

## More

- [Methodology](https://speedboostercalculator.com/methodology/)
- [Ratio chart](https://speedboostercalculator.com/speed-booster-ratio-chart/)

Disclosure: I am the developer of LensMath.
