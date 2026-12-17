# Abdullah Hamadeh

## Direction

A personal engineering site for internship reviewers and potential collaborators. The first screen identifies Abdullah, his studies and his home city. The next lets a visitor try the work and check what he contributed.

The brief is personal, precise and quiet. Personal means the geography is Abu Dhabi and the writing is in the first person. Precise means genuine project evidence and visible dates. Quiet means the scene has room to breathe, with no decorative panels, badges or synthetic activity counters. The aesthetic is midnight over Abu Dhabi. The signature is the city on a rendered night Earth with its local time.

The orbital scene uses NASA Earth Observatory’s Black Marble night lights and a custom C++ renderer. The original CV informs the simple reading order and the thin rules. The suggested navy and violet stay in the sky. Warm orange marks the city and interactive details.

## Type and layout

Self-hosted Manrope for display, DM Sans for prose and IBM Plex Mono for small time and date labels. All three use the SIL Open Font License. Use a major third scale based on 16px (13, 16, 20, 25, 31, 39, 49, 61, 76, 95), with fluid sizing for large type. Body text has a 1.55 line height. The name uses tight spacing and two lines. Limit long copy to 65 characters per line.

Plain CSS custom properties, four-pixel rhythm, a 1200px content limit and an edge-to-edge sky. Raised areas use a defined edge. Corners are 8px on controls and 16px on artwork. Full circles are reserved for pictorial elements and round controls.

| Role | OKLCH | Fallback |
| --- | --- | --- |
| Background | 14% .025 263 | #060911 |
| Surface | 19% .028 263 | #0e1420 |
| Text | 97% .006 260 | #f5f7fc |
| Secondary | 79% .024 260 | #b6bfce |
| Line | 33% .028 263 | #303746 |
| Accent | 79% .142 52 | #ffaa68 |
| Accent text | 14% .025 263 | #060911 |
| Focus | 83% .10 245 | #93cdff |
| Success | 84% .11 159 | #81e0b5 |
| Warning | 85% .12 76 | #f7c772 |
| Error | 78% .13 23 | #ff938b |

## Interaction

Links work without JavaScript. The first screen uses a subtle optional motion layer. Respect reduced motion and pause off screen. Keyboard focus is as visible as hover. Avoid tracking and remote scripts. On smaller screens keep the identity, links and city readable, with the planet below the introduction. Project previews describe the work without requiring an account.

## History

December 2026. First personal edition. The original engineering repository keeps the project notes and runnable examples.

## Audit

- Desktop and phone layouts checked in the browser, including 320 and 390 pixel widths. The globe moves below the introduction on phones. A darker overlay separates the horizon from the social links.
- The city label stays attached to the same map coordinate even when the image is cropped.
- The sky is static by default when the system requests reduced motion. A labeled button lets the visitor opt in or pause it.
- The examples use invented events and local calculations. The text and initial example remain readable with scripting off.
- Source links and contributor descriptions distinguish my role from team results.

## December 2026 revision

EDA Smart Classroom leads the project list. The 45 bars are the original simulated class totals. On the lesson page the circular marker, numeric readout and topic controls make the selected minute clear without relying on color. Native range and disclosure controls support keyboards and touch. Students can choose a recap or try a question directly. The demonstration has no camera, microphone, answer logging or analytics.

The orbit illustration uses five responsive widths between 1260 and 5040 pixels. Both layers of the comparison have the same size rules. The GitHub cover frames the sunrise and the UAE coastline together. Typography uses the local Manrope and DM Sans outlines.

The project row, classroom page and orbit comparison fit phone and desktop layouts. The 320px layout needs vertical scrolling between the chart and feedback, so the topic selection sits immediately under the chart. The native range supports Home, End and arrow keys.
