---
title: "NANO AGR RTK Receiver"
date: 2024-12-02
---

# NANO AGR RTK Receiver

## Overview

NANO AGR RTK Receiver is a multi-constellation, multi-frequency RTK receiver. It supports up to **10Hz data output**.
NANO AGR RTK Receiver supports conventional RTK **base and rover** functions. It supports a maximum of **128 hardware channels** and can receive almost all visible satellites.

![NANO AGR SMA](../../../images/gnss/NANO-AGR-SMA-00.png)

> **Default configuration**
>- UART Baud rate: 230400bps
>- Output protocol: Rover mode, NMEA 5Hz(GGA,GSA,GSV,ZDA,GST,RMC)

## Features

- Output rate 5Hz default, max up to 10Hz
- Support Multi-bands Multi-constellations
- Support RTCM output and input
- Support NMEA output
- Support setup base staion automaticlly
- Support dual-UART interface

## Ordering Information

Choose the receiver version that matches your GNSS antenna cable.

| Part number (SKU) | GNSS antenna connector | Ordering |
| --- | --- | --- |
| `NANO-AGR-SMA-15` | SMA-K (female) | Listed in the DATAGNSS store |
| `NANO-AGR-IPEX-0` | I-PEX I | Contact DATAGNSS for availability |

See the [DATAGNSS product page](https://www.datagnss.com/products/nano-agr-rtk-receiver) for connector photos and ordering information.

## Specifications

### GNSS

- GNSS Constellation
  - GPS/QZSS L1, L5
  - GALILEO E1, E5a
  - GLONASS G1
  - BDS B1I B2a
- Frequencies: L1+L5
- Channels: 128 hardware channels
- Protocol
  - NMEA output, GGA/GSA/GSV/VTG/ZDA/GLL/RMC/GST/TXT
  - RTCM v3 input and output (support MSM7 output, MSM4/MSM5/MSM7 input)
- Output rate: 1/5/10 Hz
  - 5Hz default (Dual-band, GPS/GALILEO/BDS/QZSS)
  - 10Hz (Dual-band, GPS/GALILEO/BDS/QZSS, GGA/RMC/VTG 10Hz other messages 1Hz)

### Accuracy

- Single Positioning
  - 1.5m CEP
- RTK Positioning
  - H: 1cm + 1PPM
  - V: 3cm + 1PPM

### Interface

- UART: 2 UART, default 230400bps
- GNSS antenna RF input: SMA-K (female) or I-PEX I, depending on the receiver version
- SMA version: 20-pin header with 2.0 mm pitch

The I-PEX I version uses a compact board-mounted coaxial connector. Use an antenna lead with a matching I-PEX I plug. To connect an SMA antenna to this version, use an I-PEX I-to-SMA coaxial adapter cable with the appropriate SMA connector.

### Electronic

- Input Vcc: **3.3V** (Typical)
- TTL level: 1.8~3.6V

### Environment

- Operational temp.:  -20~85℃

## Pinout

![NANO AGR SMA version pinout](../../../images/gnss/nano-agr-sma-pinout.png)

## GNSS Antenna recommendation

There is a built-in LNA and SAW in the module. It is recommended to use an active antenna with gain **less than 30 dB** and the noise figure **less than 1.5 dB**. However, if you are using a longer cable, this gain can be increased appropriately.

## Test utilities

![Satrack](../../../images/gnss/Satrack-main-00.png)

## Resources

- Download [Satrack latest version](../../../assets/software/satrack_latest.zip).
- [How to update firmware](../../../common/common_firmware_update)
- [Satrack_User_Manual](../../../assets/datasheet/Satrack_User_Manual.pdf)
