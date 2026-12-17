# Abu Dhabi from orbit

[Compare the two layers](https://abdullahshamadeh.github.io/sky.html) · [Open the 5,040 × 2,700 render](https://abdullahshamadeh.github.io/images/gulf-5040.webp)

The night lights come from NASA Earth Observatory’s [2016 Black Marble color map](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/), tile C1 at 500 m resolution. The lights are based on a mosaic of nighttime satellite observations. The sunrise, atmosphere, stars and clouds are illustrations. The homepage clock uses the browser’s current time in Asia/Dubai.

## How it works

The C++ renderer traces a ray through each pixel. Where the ray meets the globe, the renderer projects that point onto the satellite map using latitude and longitude. The camera places Abu Dhabi at (1270, 578) on the 1680 × 900 reference frame. The marker on the homepage uses those same proportions at every size.

One output pixel covers a larger area near the horizon. The renderer precomputes six smaller copies of the region and blends between resolution levels according to that area. This preserves thin roads in the foreground while keeping distant lights from breaking into specks.

The two lossless master images share the same projection. The `--map` option skips the atmospheric effects and color treatment. The export script makes five sizes of each image so high-density displays can load more detail. It also draws the cover typography from the site’s own font files and exports a lossless GitHub banner.

## Reproduce the images

Run these commands in this directory with a C++17 compiler, libjpeg, libwebp and Node 22.12 or later. On Apple Silicon with Homebrew, add `-I/opt/homebrew/include -L/opt/homebrew/lib` to the compiler command. The Node dependencies below are only needed to make the image files.

```sh
curl -fLO https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/144000/144898/BlackMarble_2016_C1.jpg
c++ -O3 -std=c++17 -pthread orbit.cpp -ljpeg -lwebp -o orbit
mkdir -p masters
./orbit BlackMarble_2016_C1.jpg 3 masters/globe.webp
./orbit BlackMarble_2016_C1.jpg 3 masters/map.webp --map
npm install --no-save --package-lock=false sharp@0.35.6 fontkit@3.1.1
node export.mjs masters/globe.webp masters/map.webp masters/abu-dhabi-orbit.webp
```

The source JPEG is 21,600 × 21,600. Its SHA-256 checksum is `446fcc72755ebc3625f96d39f2bcb247016038b74c90c655a65991e6de71b3b5`.

## Other illustrations

Run `node lesson.mjs` to draw the homepage chart from the 45 simulated class totals in [lesson.mjs](../docs/lesson.mjs). Run `node flow.mjs` to redraw the decorative EventFlow cover.
