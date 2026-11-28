---
layout: post
title: "Comet Wind — Generator & Controls"
author: Hemachander Rubeshkumar
permalink: /wind-energy-club/
date: 2026-11-28
---

## Overview & Role

Serving as **Competition Director, Generator Lead, and Controls Lead** for the Wind Energy Club at UT Dallas (August 2023 – Present), I have worked across the full electromechanical and embedded stack of a small-scale wind turbine system—from electromagnetic design and physical generator prototyping to power electronics modeling and real-time control firmware. These efforts culminated in a **top 6 national finish**.

## Coreless Axial-Flux Permanent Magnet Generator

Traditional iron-core generators suffer from cogging torque—magnetic attraction between permanent magnets and stator teeth that resists startup at low wind speeds. To maximize power production and eliminate cogging torque, I designed, simulated, and built a **custom coreless axial-flux permanent magnet (AFPM) generator**.

* **Electromagnetic Design & Simulation:** Modeled flux density, back-EMF, and winding geometry in ANSYS to balance phase voltage and internal resistance against target wind speed and RPM constraints.
* **Zero Cogging Startup:** Removing ferromagnetic stator cores eliminated cogging losses, allowing the rotor to spin up cleanly in low-wind regimes.
* **Hardware Prototyping:** Fabricated and assembled the custom stator and rotor stages, validating physical electrical characteristics against simulation predictions.

I am currently working on this generator, and detail this further [here]({{'/axial-flux-motor/' | relative_url }})

## Simulink Power Electronics & Control System Modeling

Before deploying algorithms to physical hardware, I built a full **Simulink power electronics and turbine model** calibrated to match the physical motor and generator parameters.

* **Plant Identification:** Matched electrical resistance, inductance, back-EMF constants, and mechanical inertia so simulation responses mirrored bench test data.
* **Controller Comparison:** Simulated and benchmarked **MPPT (Maximum Power Point Tracking)**, **PID**, and **LQR (Linear Quadratic Regulator)** control strategies.
* **Parameter Sweeps:** Swept passive component values and control gains across varying wind speeds, power output targets, and RPM limits to maximize overall competition scoring.

The full writeup for this is available [here]({{'/turbine-simulink/' | relative_url }})

## Embedded FreeRTOS Control Architecture

To safely manage power conversion and telemetry on the physical turbine, I architected a deterministic **state machine control system in FreeRTOS**.

* **Galvanic Isolation:** Implemented **optocoupler-based interrupt signaling over I2C** to allow communication between optically isolated microcontrollers, protecting low-voltage logic from high-voltage power stage transients.
* **Deterministic State Machine:** Structured startup, MPPT tracking, load regulation, and fault/over-speed protection states as prioritized FreeRTOS tasks.

Full documentation available [here]({{ 'wind-rtos' | relative_url }})

## Gallery & Media

*Add simulation plots, generator CAD renders, and hardware testbench photos here (e.g., `/images/wind-turbine-simulink.png`, `/images/afpm-generator.jpg`).*
