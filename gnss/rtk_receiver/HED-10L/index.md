---
title: "NANO-HED10L-00 Dual-Antenna RTK Receiver"
date: 2025-04
---

# NANO-HED10L-00 Dual-Antenna RTK Receiver

## Overview

The NANO-HED10L-00 combines two GNSS modules on one board for RTK positioning and dual-antenna heading. The board reports the position of the master antenna and the heading of the baseline between the antennas. Heading works without external corrections. Supply RTCM corrections for absolute RTK positioning.

![NANO-HED10L-00 receiver board](../../../images/gnss/HED-10L/NANO-HED10L-00.png)

## Receiver specifications

| Parameter | Receiver specification |
| --- | --- |
| Hardware channels | 128 |
| GNSS frequencies | GPS and QZSS L1, L5 · BeiDou B1, B2a · Galileo E1, E5a |
| Default position update rate | 5 Hz |
| Serial ports | Two UARTs |
| RTK position accuracy | Horizontal 10 mm + 1 ppm, vertical 30 mm + 1 ppm |
| Dual-antenna heading accuracy | 0.1° at a 1 m antenna baseline |
| RTK initialization | Less than 10 s |
| Power and communication | USB Type-C or 6-pin connector (1.25 mm pitch) |
| Supply voltage / current | 4.75–5.25 V / approximately 200 mA |
| Operating temperature | −20 °C to +60 °C |
| Antenna connectors | Two SMA connectors, one master and one secondary |
| Dimensions / weight | 65 × 36 mm / 13 g |

Antennas are sold separately for this SKU. See the [NANO-HED10L receiver product listing](https://www.datagnss.com/products/nano-hed10l-rtk-receiver).

### PINOUT

6P 1.25mm connector (from left to right):

- 5V
- Rx
- Tx
- PPS
- PPS
- GND

> **Default configuration**
>- USB UART Baud rate: 230400bps
>- 6P UART Baud rate: 230400bps
>- Output protocol: Rover mode, NMEA 1Hz(GGA,GSA,GSV,ZDA,GST,RMC,PALYSBLS)
>- Baseline setting in this receiver guide: 0.96 m. Measure the installed antenna spacing and enter it in Satrack as described below.

### Quick guide

Secure both antennas before powering on the board.

Both 2 antennas should be placed in an open-sky environment, with a distance of approximately 0.95–1.05 meters between them.

After securing the antennas, connect the main board's Type-C port to your computer's USB port. Open the Device Manager on Windows to check the corresponding USB COM port number. Then, launch the Satrack software, select the correct port, set the baud rate to 230400 bps, and connect.

Open the "View - Baseline Information View" window in the menu to begin testing.

>Related link:
>- Download [Satrack latest version](../../../assets/software/satrack_latest.zip).

### DIP Switcher

Set DIP switches 3 and 4 to ON to receive positioning and heading data over USB Type-C.

### Protocol 

The `$PALYSBLS` sentence reports baseline length, yaw, pitch and solution mode.

```text
$PALYSBLS,025217.000,-0.577,1.030,0.782,1.416,119.25,33.55,F*4A
```

| No. | Field | Example | Description |
| --- | --- | --- | --- |
| 1 | Start character | `$` | Start of sentence (hex 24). |
| 2 | Address | `PALYSBLS` | Sentence identifier. |
| 3 | Fix time | `025217.000` | Time of the heading fix in hours, minutes and seconds (`hhmmss.sss`). |
| 4 | Latitude component | `-0.577` | Baseline projection along the latitude axis, in metres. |
| 5 | Longitude component | `1.030` | Baseline projection along the longitude axis, in metres. |
| 6 | Height component | `0.782` | Vertical projection of the baseline, in metres. |
| 7 | Baseline length | `1.416` | Distance between the rover and base antennas, in metres. |
| 8 | Yaw | `119.25` | Baseline heading relative to north, in degrees. |
| 9 | Pitch | `33.55` | Angle between the baseline and the horizontal plane, in degrees. |
| 10 | Solution mode | `F` | `A` = autonomous, `D` = differential, `F` = RTK float, `R` = RTK fixed, `E` = estimated (dead reckoning), `N` = invalid. |
| 11 | Checksum | `*4A` | Asterisk (hex 2A) followed by the two-digit hexadecimal checksum. |
| 12 | Terminator | `<CR><LF>` | Carriage return (hex 0D) followed by line feed (hex 0A). |

### How to Install

![HED-10L-installation](../../../images/gnss/HED-10L/HED-10L-installation.png)

#### Installation

The figure below is a typical installation method for UAV, where the baseline length is the distance between the centers of two antennas, which needs to be measured to obtain this value.

![HED-10L-installation-1](../../../images/gnss/HED-10L/HED-10L-installation-1.png)

#### Config baseline

After installation, the baseline length needs to be configured.

Then open [Satrack software](../../../assets/software/satrack_latest.zip) , "View" - "AS Message View", choose "CFG-BLCNST" to config the baseline length and tolerant like below screenshot, then press "send":

![HED-10L-installation-config-bl](../../../images/gnss/HED-10L/HED-10L-installation-config-bl.png)

>If the distance between the two antennas remains unchanged, this setting only needs to be done once.

#### Configuration for Ardupilot

If we install according to the diagram above, the dimensions are also as shown in the picture.
The parameters of Ardupilot need to be set as follows:

GPS_POS1_X = 0
GPS_POS1_Y = +0.25
GPS_POS1_Z = -0.14

> This installation example was tested with a custom ArduPilot firmware build.

## Resources

- [Allystar GNSS binary protocol](../../../common/common_allystar_binary_protocol)
- [Satrack_User_Manual](../../../assets/datasheet/Satrack_User_Manual.pdf)
- [HED-10L 3D Step file](../../../assets/drawing_files/NANO-HED-10L-3D_20260224.zip)
