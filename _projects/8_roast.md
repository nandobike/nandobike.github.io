---
layout: page
title: RoastCast
description: A meat probe, an ESP32 and a heating model that predicts when to pull the roast
img: assets/img/roast.jpg
importance: 8
category: work
---

I wanted to know _when_ a tri tip would be ready, not only how hot it was. RoastCast, my thermometer, logs a meat probe, serves a plot to any phone on the network, and predicts the time to reach the pull temperature.

{% include figure.liquid path="assets/img/roast/breadboard.jpg" title="Breadboard prototype" class="img-fluid rounded z-depth-1" zoomable=true %}

## Hardware

- Arduino Nano ESP32
- ADS1115 16-bit ADC
- A 100 kΩ NTC meat probe with a 2.5 mm plug, and a matching jack
- One 46.87 kΩ resistor

The probe and resistor form a voltage divider on the 3.3 V rail. The ADS1115 reads both the middle of the divider and the rail itself, so the resistance comes from a ratio and supply drift cancels:

$$
R_{probe} = R_{ref} \frac{V_{node}}{V_{rail} - V_{node}}
$$

Temperature then follows from the beta model of a thermistor, calibrated with ice slush, room temperature and boiling water (corrected for altitude).

## Software

The board does everything. It reads the probe, keeps the history in memory, joins the home network (or starts its own hotspot), and serves the page, which draws the plot and fits the model in the browser. There is no app and no cloud service.

{% include figure.liquid path="assets/img/roast/web-page.jpg" title="The page on a phone, during a bench test at room temperature" class="img-fluid rounded z-depth-1" max-width="360px" zoomable=true %}

## Predicting the finish

A roast starts slowly while heat conducts inward, so a simple Newton's-law exponential badly overestimates the time early on. A stretched exponential handles that lag:

$$
T(t) = T_d - (T_d - T_0)\, e^{-(t/\tau)^n}
$$

Here $$T_d$$ is the driving temperature, $$\tau$$ a time scale and $$n > 1$$ the lag. Late in the cook the fit works better when $$T_d$$ is well below the oven setting, which would be consistent with evaporative cooling at the surface.

To test it, I replayed a tri tip cook that I had logged by hand. The pull was at about 6:04 PM.

| Data up to | Predicted pull |
| ---------- | -------------- |
| 4:57 PM    | 5:32 PM        |
| 5:18 PM    | 5:37 PM        |
| 5:32 PM    | 5:58 PM        |
| 5:45 PM    | 6:03 PM        |

{% include figure.liquid path="assets/img/roast/convergence.png" title="Top: fits using the data up to each time in the table. Bottom: the predicted pull as the cook went on, against the actual pull. The jump near 5:22 PM is where the fit starts treating the driving temperature as free" class="img-fluid rounded z-depth-1" zoomable=true %}

This is encouraging, but it is one cook, and the fitting rules were chosen knowing how it ended. The late-cook $$T_d$$ also sits at the lowest value the fit allows, so it is not a measurement of anything yet.

{% include figure.liquid path="assets/img/roast/replay.png" title="Replay of the logged cook (interpolated between hand readings), shown in °C" class="img-fluid rounded z-depth-1" max-width="360px" zoomable=true %}

## Carrier board

To replace the breadboard I made a small two-layer carrier board in KiCad. The Nano and ADS1115 plug into sockets, the jack sits on the edge, and a spare header is ready for an oven thermocouple.

{% include figure.liquid path="assets/img/roast/board.png" title="KiCad render of the board" class="img-fluid rounded z-depth-1" zoomable=true %}

## Next

- Assemble the board and print a case
- Check the calibration against a reference thermometer
- Cook with it, then fit a two-stage physical model that uses the measured oven temperature
