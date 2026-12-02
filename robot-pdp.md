---
layout: post
title: "2.3kW Power Distribution Panel for Humanoid Robotics"
date: 2026-12-01
tags: [portfolio, power-electronics, pcb-design, senior-design, robotics]
---

> **Project Status:** *Sponsor-Restricted -- Project details will be omitted as a result. The following is a cursory glance only*

### Project Overview
* **Roles:** Embedded Systems Lead, Power Electronics, PCB Design
* **Sponsor:** Texas Instruments (Senior Design Capstone, UT Dallas)
* **Tools / Stack:** Altium Designer, SPICE Simulation, Power MUXing, Battery OR-ing, TPLD, Oscilloscopes
* **Key Deliverable:** 2.3kW high-density power distribution network (PDN) tailored for autonomous humanoid robotics

---

### Architectural Summary
Humanoid robots demand high peak power delivery within tight spatial and thermal envelopes while maintaining uninterrupted logic and actuator rail stability during rapid dynamic movements. Under mentorship from Texas Instruments engineers, I am designing the electrical hardware architecture for a **2.3kW smart power distribution panel**.

### Key Engineering Contributions
* **Redundant Power Supply Architecture:** Engineered an implementation of intelligent dual-source power stage utilizing **Power MUXing**, **Battery OR-ing**, and **Ideal Diode controllers** orchestrated by a **TI Programmable Logic Device (TPLD)** to ensure seamless hot-swapping and fail-safe power transitions.
* **Regenerative Transient Voltage Capture:** Designed dedicated transient capture circuitry to absorb and recover reverse-voltage spikes generated during high-torque motor braking events, protecting upstream buses and improving overall system efficiency.

---

### Verification & Testing Plan
* **Bus Stability & Transient Response:** Verifying safe operation in all operating modes, testing redundancies.
* **Thermal Profiling:** Analyzing steady-state current density and component junction temperatures under continuous 2.3kW load conditions, and measuring system efficiency.