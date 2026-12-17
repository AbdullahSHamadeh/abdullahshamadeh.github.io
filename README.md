# Abdullah Hamadeh

[Personal website](https://abdullahshamadeh.github.io/) · [Engineering projects](https://github.com/AbdullahSHamadeh/ai-engineering-portfolio) · [LinkedIn](https://www.linkedin.com/in/abdullah-hamadeh-4b2b3b37a/)

I study AI engineering at MBZUAI in Abu Dhabi. I’m interested in starting a company and learning how to lead a team.

[EDA Smart Classroom](https://abdullahshamadeh.github.io/eda.html) was our idea for helping students catch up privately during a lecture. The demo uses the totals from a simulated 45-minute class. Try a practice question or read why I’d rethink the role of cameras.

The [EventFlow experiment](https://abdullahshamadeh.github.io/eventflow.html) shows how two simulations with the same event counts can behave differently.

[Compare the map and the finished render](https://abdullahshamadeh.github.io/sky.html) with the slider. The lights come from satellite observations. The sunrise, clouds and star field are drawn in C++.

![The Gulf at night, rendered in C++ using NASA Earth Observatory’s Black Marble map](docs/images/gulf-2520.webp)

## How the site works

- [docs](docs/) contains the static site. It runs without a build step, tracking scripts or third-party fonts loaded at runtime.
- [art](art/) contains the C++ renderer, NASA source credits and instructions for generating the artwork.
- [tests](tests/) checks the simulated lesson, event orders and the numeric cases in the [Receipt Reader example](https://abdullahshamadeh.github.io/#receipts). The [Python source](https://github.com/AbdullahSHamadeh/A1220-lab1-AbdullahHamadeh) has the full command-line workflow.
- [Design notes](DESIGN.md) describe the typography, color choices and reduced-motion behavior.

## Run locally

```sh
python3 -m http.server --directory docs 8000
```

Open http://localhost:8000 in a browser. To check the example, run `node --test tests/*.test.mjs` with Node 20 or later.

Manrope, DM Sans and IBM Plex Mono are self-hosted under the [SIL Open Font License](docs/fonts/).
