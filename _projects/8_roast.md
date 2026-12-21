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

{% include figure.liquid path="assets/img/roast/web-page.jpg" title="The thermometer page replaying the December 18 cook, 01:05 in" class="img-fluid rounded z-depth-1" max-width="360px" zoomable=true %}

## Predicting the finish

A roast starts slowly while heat conducts inward, so a simple Newton's-law exponential badly overestimates the time early on. A stretched exponential handles that lag:

$$
T(t) = T_d - (T_d - T_0)\, e^{-(t/\tau)^n}
$$

Here $$T_d$$ is the driving temperature, $$\tau$$ a time scale and $$n > 1$$ the lag. Late in the cook the fit works better when $$T_d$$ is well below the oven setting, which would be consistent with evaporative cooling at the surface.

To test it, before the thermometer existed, I replayed a tri tip cook from December 11 that I had logged by hand. Times are hours and minutes (hh:mm) from when the meat went in the oven. The pull was at 01:27.

| Data up to | Predicted pull |
| ---------- | -------------- |
| 00:20      | 00:55          |
| 00:41      | 01:00          |
| 00:55      | 01:21          |
| 01:08      | 01:26          |

{% include figure.liquid path="assets/img/roast/convergence.png" title="Top: fits using the data up to each time in the table. Bottom: the predicted pull as the cook went on, against the actual pull. The jump near 00:45 is where the fit starts treating the driving temperature as free" class="img-fluid rounded z-depth-1" zoomable=true %}

This was encouraging, but it was one cook, and the fitting rules were chosen knowing how it ended. The late-cook $$T_d$$ also sits at the lowest value the fit allows, so it is not a measurement of anything yet.

{% include figure.liquid path="assets/img/roast/replay.png" title="The thermometer page replaying the December 11 cook (interpolated between hand readings)" class="img-fluid rounded z-depth-1" max-width="360px" zoomable=true %}

## First cook with the thermometer

On December 18 RoastCast logged its first roast: a large tri tip, trimmed, dry-brined overnight in the refrigerator, in a 275 °F oven. It reached 128 °F at about 01:31. The trend is clear, but the readings were very noisy.

{% include figure.liquid path="assets/img/roast/cook-2.png" title="Top: the logged probe temperature. Bottom: the predicted pull time, replaying the log with the same fit the page uses" class="img-fluid rounded z-depth-1" zoomable=true %}

The page showed me no predicted time during the cook, and I have not been able to reproduce that. The bottom panel is a replay afterwards. From about 00:38 to 00:58 it says about 01:18, some 13 minutes early. Once the fit lets the driving temperature float, it jumps to between 01:33 and 01:45, up to 14 minutes late, and closes in at the end.

## The noise puzzle

On my office desk, powered by the computer, the readings were steady to about 0.1 mV. In the kitchen, during the cook, they scattered by about 24 mV, or 1.5 °F. Same board, same probe. What changed?

My first suspects were the missing filter capacitor and the Wi-Fi radio. Short captures at the desk showed that the probe does pick up 60 Hz mains hum, but that Wi-Fi adds little beyond brief spikes. A 0.1 µF capacitor would cut the hum by only 20 to 40 %.

So the next day I replaced the tri tip with a cup of water, put the probe in it, and ran it in the oven three ways: oven off and oven on, powered by a two-prong USB wall adapter, then oven on, powered by a battery.

{% include figure.liquid path="assets/img/roast/noise.png" title="Scatter of the readings around a smooth local fit, for the three water runs and part of the cook" class="img-fluid rounded z-depth-1" zoomable=true %}

Here the noise is the rms scatter around a smooth fit over about a minute. The signal is how much the roast warmed in one minute of the Dec 18 cook, on average 0.85 °F, and the same value is used for every run. A ratio below 1 means a minute of cooking is buried in the scatter.

- **The oven was not the main cause.** With the oven off, the kitchen was still far noisier than the desk. Switching the oven on mostly added noise in the first couple of minutes of preheating.
- **The power supply was.** On battery the noise in the oven dropped about seven times, from 0.76 to 0.11 °F.

My explanation, which I have not proven: the two-prong adapter leaves the board floating with some mains voltage relative to earth, and the probe's braided metal cable, next to a grounded metal oven, completes a path through the measurement. In other words, an antenna. A computer would ground the board, which would explain the quiet desk. The firmware also samples every 50 ms, exactly three mains cycles, so its averaging probably does not cancel the hum.

One piece is still missing: the cook was twice as noisy as the water run on the same adapter. Meat instead of water, or a different cable position, could be why, but I have not tested it.

## Carrier board

To replace the breadboard I made a small two-layer carrier board in KiCad. The Nano and ADS1115 plug into sockets, the jack sits on the edge, and a spare header is ready for an oven thermocouple.

{% include figure.liquid path="assets/img/roast/board.png" title="KiCad render of the board" class="img-fluid rounded z-depth-1" zoomable=true %}

## Next

- Cook on battery power
- Add the filter capacitors, and average over whole mains cycles in the firmware
- Assemble the board and print a case
- Check the calibration against a reference thermometer
- Fit a two-stage physical model that uses the measured oven temperature
