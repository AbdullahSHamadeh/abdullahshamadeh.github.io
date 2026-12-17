// A view over the Gulf. Input: NASA Earth Observatory Black Marble 2016, 3 km
// RGB. The night lights use geographic coordinates. Atmospheric light and stars
// are illustrative. clang++ -O3 -std=c++17 orbit.cpp -ljpeg -lwebp -o orbit
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <jpeglib.h>
#include <random>
#include <string_view>
#include <thread>
#include <vector>
#include <webp/encode.h>

namespace {
using namespace std;
struct V {
  double r, g, b;
  V operator+(V v) const { return {r + v.r, g + v.g, b + v.b}; }
  V operator-(V v) const { return {r - v.r, g - v.g, b - v.b}; }
  V operator*(double s) const { return {r * s, g * s, b * s}; }
  double dot(V v) const { return r * v.r + g * v.g + b * v.b; }
  V unit() const { return *this * (1 / sqrt(dot(*this))); }
  V cross(V v) const {
    return {g * v.b - b * v.g, b * v.r - r * v.b, r * v.g - g * v.r};
  }
};
double sat(double a) { return clamp(a, 0., 1.); }
double step(double a, double b, double x) {
  double t = sat((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
double sq(double x) { return x * x; }
double gauss(double x) { return exp(-x * x); }
double hash(int x, int y) {
  uint32_t z = uint32_t(x) * 1664525u + uint32_t(y) * 345637u;
  z = (z ^ (z >> 16)) * 0x7feb352dU;
  z = (z ^ (z >> 15)) * 0x846ca68bU;
  return (z ^ (z >> 16)) / 4294967295.;
}
double noise(double x, double y) {
  int i = int(floor(x)), j = int(floor(y));
  double u = step(0, 1, x - i), v = step(0, 1, y - j);
  return ((1 - u) * hash(i, j) + u * hash(i + 1, j)) * (1 - v) +
         ((1 - u) * hash(i, j + 1) + u * hash(i + 1, j + 1)) * v;
}
double fbm(double x, double y) {
  double a = 0, weight = .5;
  for (int i = 0; i < 8; i++) {
    a += weight * noise(x, y);
    weight *= .536;
    double r = 1.66 * x + 1.21 * y;
    y = 1.66 * y - 1.21 * x;
    x = r;
  }
  return a;
}
int tw, th;
vector<unsigned char> tex;
bool load(const char *file) {
  FILE *f = fopen(file, "rb");
  if (!f)
    return false;
  jpeg_decompress_struct c{};
  jpeg_error_mgr e{};
  c.err = jpeg_std_error(&e);
  jpeg_create_decompress(&c);
  jpeg_stdio_src(&c, f);
  jpeg_read_header(&c, true);
  jpeg_start_decompress(&c);
  tw = c.output_width;
  th = c.output_height;
  if (c.output_components != 3 || tw != 13500 || th != 6750) {
    fclose(f);
    jpeg_destroy_decompress(&c);
    return false;
  }
  tex.resize(3 * tw * th);
  while (c.output_scanline < c.output_height) {
    unsigned char *p = &tex[3 * tw * c.output_scanline];
    jpeg_read_scanlines(&c, &p, 1);
  }
  jpeg_finish_decompress(&c);
  jpeg_destroy_decompress(&c);
  fclose(f);
  return true;
}
V read(int x, int y) {
  auto *p = &tex[3 * (y * tw + x)];
  return {double(*p), double(p[1]), double(p[2])};
}
V sample(double x, double y) {
  x = clamp(x, 0., tw - 1.001);
  y = clamp(y, 0., th - 1.001);
  int i = int(x), j = int(y);
  double u = x - i, v = y - j;
  return (read(i, j) * (1 - u) + read(i + 1, j) * u) * (1 - v) +
         (read(i, j + 1) * (1 - u) + read(i + 1, j + 1) * u) * v;
}
constexpr double cx = 1640, cy = 1510, radius = 1320;
constexpr double pinX = 1270, pinY = 578, sunX = 1090;
const double sunY = cy - sqrt(sq(radius) - sq(sunX - cx));
const double pi = acos(-1), rad = pi / 180.;
const double camera = 1.23;
// Perspective ray hitting a unit sphere. q=1 at the limb.
V surface(double x, double y) {
  double q = sqrt(x * x + y * y);
  double a = atan2(q, sqrt(camera * camera - 1));
  double v = asin(min(1., camera * sin(a))) - a;
  return {sin(v) * x / max(q, 1e-8), sin(v) * y / max(q, 1e-8), cos(v)};
}
const V anchor = surface((pinX - cx) / radius, (cy - pinY) / radius);
const V east0 = V{0, 1, 0}.cross(anchor).unit(), north0 = anchor.cross(east0);
const double roll = -.19;
const V north = north0 * cos(roll) + east0 * sin(roll),
        east = north.cross(anchor);
// Project the same source pixels in both versions of the comparison.
struct UV { double u, v; };
UV textureUV(double x, double y) {
  V n = surface((x - cx) / radius, (cy - y) / radius);
  double lat = 24.4539 * rad;
  double lon = 54.3773 + atan2(n.dot(east), n.dot(anchor) * cos(lat) -
                                                n.dot(north) * sin(lat)) /
                             rad;
  double phi = asin(n.dot(north) * cos(lat) + n.dot(anchor) * sin(lat)) / rad;
  double u = tw * (.5 + lon / 360.), v = th * (.5 - phi / 180.);
  return {u, v};
}
V planet(double x, double y, double d, double dd) {
  auto [u, v] = textureUV(x, y);
  V land = sample(u, v);
  double lights = pow(sat((land.r - 31) / 208.), .86);
  double haze = 0;
  for (int i = 0; i < 12; i++) {
    double a = 2.4 * i, r = .9 + i * .78;
    haze += sat((sample(u + cos(a) * r, v + sin(a) * r).r - 42) / 203.);
  }
  haze /= 12;
  double relief = sat((land.r - 7) / 30.);
  double cloud = fbm(u * .009, v * .011);
  double wisps = fbm(u * .02 + 4 * cloud, v * .04 + 1.7 * cloud);
  double clouds = step(.38, .89, cloud * .5 + wisps * .5);
  double blue = exp(-d / 145.);
  double brightness = .37 + .55 * gauss(dd / 650.);
  V ground = V{3, 7, 16} + V{8, 16, 34} * relief +
             V{3, 8, 19} * sat((land.b - 18) / 43.);
  ground = ground + V{22, 42, 85} * (clouds * (.52 + 1.6 * blue));
  V city = V{285, 159, 48} * lights + V{28, 55, 82} * lights * lights +
           V{122, 48, 9} * haze;
  return ground * brightness + city * (.93 - .6 * blue) * (1 - clouds * .26) +
         V{21, 63, 170} * blue * (.36 + brightness);
}
V sky(double x, double y) {
  double d = hypot(x - cx, y - cy) - radius;
  double dx = x - sunX, dy = y - sunY, dd = hypot(dx, dy);
  double gas = fbm(x * .004, y * .006);
  double nebula = pow(sat(fbm(x * .006 + gas * 3, y * .009 + gas * 4)), 2.) *
                  gauss((y - 858 + .51 * x) / 185.);
  V c = V{5, 8, 17} + V{8, 16, 46} * (gas * gauss(dd / 800.)) +
        V{37, 39, 98} * nebula;
  if (d < 0)
    c = planet(x, y, -d, dd);
  double h = abs(d);
  double intensity = (.38 + .67 * gauss(dd / 545.));
  c = c + V{40, 85, 199} * (intensity * exp(-h / (d < 0 ? 28. : 46.))) +
      V{76, 157, 245} * (intensity * exp(-h / 7.));
  c = c + V{156, 201, 251} * (intensity * exp(-h / 1.75));
  if (d >= 0)
    c = c + V{30, 38, 119} * exp(-h / 163.) * intensity;
  c.b *= 1. - .79 * gauss(dd / 190.) * exp(-h / 85.);
  c.g *= 1. - .53 * gauss(dd / 155.) * exp(-h / 90.);
  c = c + V{129, 29, 42} * (gauss(dd / 268.) * exp(-h / 92.)) +
      V{224, 95, 8} * (gauss(dd / 128.) * exp(-h / 36.));
  c = c + V{285, 150, 16} * (gauss(dd / 63.) * exp(-h / 10.)) +
      V{375, 250, 243} * gauss(dd / 21.);
  c = c + V{255, 113, 9} * exp(-dd / 32.) +
      V{136, 64, 12} * (exp(-abs(dx) / 132.) * gauss(dy / 1.1));
  return c;
}
V color(V c, double x, double y) {
  double weight = .12 + .88 * step(170, 970, x);
  c = V{5, 8, 17} * (1 - weight) + c * weight;
  double grain = (hash(x * 10, y * 10) - .5) * 2.3;
  return c + V{1, 1, 1} * grain;
}
unsigned char encode(double v) {
  return clamp(v > 216 ? 216 + 39 * (1 - exp((216 - v) / 39)) : v, 0., 255.);
}
} // namespace
int main(int argc, char **argv) {
  const bool mapOnly = argc == 5 && string_view(argv[4]) == "--map";
  if ((argc != 4 && !mapOnly) || !load(argv[1])) {
    fprintf(stderr,
            "Usage: orbit BlackMarble_2016_3km.jpg scale output.webp [--map]\n");
    return 1;
  }
  int s = clamp(atoi(argv[2]), 1, 3), w = 1680 * s, h = 900 * s;
  vector<unsigned char> out(3 * w * h);
  vector<thread> workers;
  for (int k = 0; k < 8; k++)
    workers.emplace_back([&, k] {
      for (int j = k; j < h; j += 8)
        for (int i = 0; i < w; i++) {
          double x = (i + .5) / s, y = (j + .5) / s;
          auto *b = &out[(j * w + i) * 3];
          if (mapOnly) {
            if (hypot(x - cx, y - cy) < radius) {
              auto [u, v] = textureUV(x, y);
              auto rgb = sample(u, v);
              b[0] = lround(rgb.r);
              b[1] = lround(rgb.g);
              b[2] = lround(rgb.b);
            }
            continue;
          }
          V p = color(sky(x, y), x, y);
          b[0] = encode(p.r);
          b[1] = encode(p.g);
          b[2] = encode(p.b);
        }
    });
  for (auto &t : workers)
    t.join();
  mt19937 g(28);
  auto rand01 = [&]() { return generate_canonical<double, 32>(g); };
  for (int z = 0; !mapOnly && z < 4100; z++) {
    double x = rand01() * 1680, y = rand01() * 900;
    if (hypot(x - cx, y - cy) < radius + 8)
      continue;
    double f = pow(rand01(), 6), size = .22 + .49 * f,
           mag = (29 + 180 * f) * (.28 + .72 * step(60, 1050, x));
    bool bright = z % 87 == 1;
    double hue = rand01();
    V star = V{.68 + .32 * hue, .81 + .16 * hue, 1 - .20 * hue};
    int span = s * (bright ? 10 : 3);
    for (int j = max(0, int(y * s) - span); j < min(h, int(y * s) + span); j++)
      for (int i = max(0, int(x * s) - span); i < min(w, int(x * s) + span);
           i++) {
        double dx = (i + .5) / s - x, dy = (j + .5) / s - y, r = hypot(dx, dy);
        double m = mag * (gauss(r / size) + .09 * gauss(r / (size * 2.7)));
        if (bright)
          m += 185 * gauss(r / .91) + 30 * gauss(r / 3.) +
               90 * (gauss(dx / .35) + gauss(dy / .35)) * exp(-r / 2.6);
        auto *p = &out[(j * w + i) * 3];
        p[0] = min(255., p[0] + m * star.r);
        p[1] = min(255., p[1] + m * star.g);
        p[2] = min(255., p[2] + m * star.b);
      }
  }
  uint8_t *data = nullptr;
  size_t len = WebPEncodeRGB(out.data(), w, h, w * 3, s == 1 ? 94 : 91, &data);
  FILE *dest = fopen(argv[3], "wb");
  if (!dest || !len)
    return 2;
  auto written = fwrite(data, 1, len, dest);
  fclose(dest);
  WebPFree(data);
  return written == len ? 0 : 3;
}
