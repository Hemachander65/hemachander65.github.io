---
layout: post
author: Hemachander Rubeshkumar
tags: [portfolio, in-progress, wind-energy, comet-wind, power-systems, embedded-systems, control-systems]
permalink: /wind-rtos/
title: Turbine-Side FreeRTOS Controller
---

## TLDR:
To minimize power consumption during low-wind speeds, I implemented a state machine that powered off sensors and other operating functions. In extreme cases, this controller turns off everything and enters hibernation, utilizing a GPIO interrupt pin that reads state changes using I2C protocol.

## What does Turbine-Side mean?
This code was designed for use in the Collegiate Wind Competition, hosted by the U.S. Department of Energy. (This competition has now been rebranded to the Clean Energy Workforce Competition \[CWC+\], and is run by RePowering Schools). The rules of this competition state that there are two separate electrical enclosures, Turbine Side, and Load Side. Turbine Side is limited to operating purely on the power produced by the turbine's operations, while Load Side has access to external power sources. They are allowed to communicate using 2 optically isolated wires. 

### Communication
The two optically isolated wires are 
> 


##

![QMK Configurator](/images/dactyl1.png)
<div style="text-align: center;">
  QMK's Web Configurator Tool
</div>
 
### Rules.mk
The rules.mk file was almost entirely blank, save for the following line: 
`KEY_OVERRIDE_ENABLE = yes`
This was essential to implementing the ‘()’ key.

> 
### 

![Info.json](/images/dactyl2.png)
<div style="text-align: center;">
  Code snippet in info.json handling diode matrix
</div>

### 
![Config.h 1](/images/dactyl3a.png)
![Config.h 2](/images/dactyl3b.png)
<div style="text-align: center;">
  ASCII Art/Diagram comparing physical keyboard to firmware, and pin definitions in config.h
</div>

After properly setting up these “code snippets of Exodia”, we can finally compile this into a hex file in QMK MSYS.`
![Info.json](/images/dactyl4a.png)
![Info.json](/images/dactyl4b.png)
<div style="text-align: center;">
  QMK MSYS output of the Final, Successful Compilation of Firmware
</div>

 
![Info.json](/images/dactyl5.png)
<div style="text-align: center;">
  QMK Keytester Software
</div>

## Conclusion

## Gallery
