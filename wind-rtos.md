---
layout: post
author: Hemachander Rubeshkumar
tags: [portfolio, in-progress, wind-energy, comet-wind, power-systems, embedded-systems, control-systems]
permalink: /wind-rtos/
title: Turbine-Side FreeRTOS Controller
---

## 


## 


### 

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
