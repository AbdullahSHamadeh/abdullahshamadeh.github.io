# The view over Abu Dhabi

The night lights use NASA Earth Observatory’s [2016 Black Marble color map](https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/) at 3 km resolution. The source is a mosaic of nighttime observations, not a live weather map. The sunrise, blue atmosphere, star field and clouds are artistic additions. The time label uses the visitor’s browser clock set to the Asia/Dubai time zone.

The C++ renderer casts a ray for each pixel. Where the ray meets Earth, it looks up the corresponding longitude and latitude in the map. The camera is oriented to put Abu Dhabi at (1270, 578) on a 1680 by 900 image. The site uses the same proportions for the location marker at every screen size.

## Reproduce the images

The program requires a C++17 compiler, libjpeg and libwebp. Run the commands in this directory. On Apple Silicon with Homebrew, add `-I/opt/homebrew/include -L/opt/homebrew/lib` to the compiler command.

```sh
curl -fLO https://assets.science.nasa.gov/content/dam/science/esd/eo/images/imagerecords/144000/144898/BlackMarble_2016_3km.jpg
c++ -O3 -std=c++17 -pthread orbit.cpp -ljpeg -lwebp -o orbit
./orbit BlackMarble_2016_3km.jpg 1 ../docs/images/gulf-small.webp
./orbit BlackMarble_2016_3km.jpg 2 ../docs/images/gulf.webp
./orbit BlackMarble_2016_3km.jpg 1 ../docs/images/gulf-map.webp --map
```

The `--map` option uses the same camera and texture lookups as the finished picture. It skips the styling, atmospheric layers and stars so the [interactive comparison](https://abdullahshamadeh.github.io/sky.html) can line up the coast in both views.

Run `node flow.mjs` to redraw the separate EventFlow cover. Its curves are decorative and do not encode study results.
