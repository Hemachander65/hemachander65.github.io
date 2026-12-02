---
layout: post
author: Hemachander Rubeshkumar
tags: [portfolio, simulink, wind-energy, comet-wind, power-electronics, electromagnetics]
permalink: /axial-flux-motor/
title: Axial Flux Permanent Magnet Generator
date: 2026-12-01
---
> **Project Status:** *The details of this project might be published in the near future, and are therefore not available at this time. The following is a cursory glance.*

### Project Overview
* **Role:** Competition Director & Electromechanical Lead (Comet Wind)
* **Tools & Stack:** ANSYS Maxwell, MATLAB/Simulink, SolidWorks, CNC Milling, FDM 3D Printing
* **Key Outcome:** Custom PCB-stator coreless generator optimized for low-wind-speed cut-in and high power-to-weight efficiency

---

### Architectural Summary
Conventional iron-core generators suffer from cogging torque that prevents small-scale wind turbines from starting up efficiently in low wind speeds. To maximize low-RPM energy capture for national collegiate competition, I designed and fabricated a custom **coreless Axial-Flux Permanent Magnet (AFPM) generator** utilizing a precision-routed PCB stator.

### Key Engineering Contributions
* **Electromagnetic FEA Optimization:** Modeled 3D magnetic flux density, back-EMF waveforms, and eddy-current losses in **ANSYS Maxwell**, iterating rotor-stator air gaps and magnet pole geometries to eliminate cogging torque while maximizing flux linkage.
* **PCB Stator & Mechanical Integration:** Co-engineered a multi-layer PCB stator paired with custom-machined and 3D-printed rotor housings to maintain tight axial tolerances under high rotational speeds.
* **System-Level Control Coupling:** Measured physical phase resistance, inductance, and voltage constant ($K_e$) to build a high-fidelity **Simulink** plant model, enabling accurate hardware-in-the-loop tuning of our Maximum Power Point Tracking (MPPT) firmware.

---

### Verification & Bench Testing
* **Testbed Characterization:** Bench-tested open-circuit phase voltage ($V_{oc}$) and rectified power curves across target RPM sweeps to validate ANSYS FEA predictions against physical hardware.