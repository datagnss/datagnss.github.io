---
title: "MA-10P V2 Wiki"
date: 2026-08-18
---
# MA-10P V2 Wiki

<div class="blocknote" hidden style="background: #fff9e6; border-color: #ead89d;">
  <div class="blocknote__title" style="background: #fff1c2; border-bottom-color: #ead89d;">MA10P-V2-CLAS Firmware Upgrade Recommended</div>
  <div class="blocknote__body">
    <p>The MA10P-V2-CLAS positioning engine has been updated. We recommend upgrading all MA10P-V2-CLAS receivers to firmware <strong>0.8.0.150</strong>.</p>
    <ul>
      <li>The positioning engine now runs in PPP-RTK mode.</li>
      <li>Supports a 5 Hz output rate.</li>
      <li>Wi-Fi is the default wireless mode. Press and hold <strong>F1</strong> for more than 5 seconds to switch between Wi-Fi and Bluetooth Low Energy (BLE).</li>
    </ul>
    <p>After upgrading, the USB serial port <code>SERIAL-B</code> outputs NMEA sentences at <strong>230400 bps</strong>.</p>
    <p>For step-by-step instructions, see the <a href="./firmware-update/">MA10P-V2 firmware update guide</a>.</p>
  </div>
</div>

## Overview

MA-10P V2 is a high-precision GNSS PPP receiver based on the D10P module.
It is designed for Japan's QZSS PPP services and supports GPS, QZSS, Galileo, BDS, and GLONASS on L1/L5 frequencies.

Within the QZSS service coverage area, including major parts of the Asia-Pacific region and Australia as shown in the coverage map below, the receiver enables convenient real-time PPP positioning without requiring any local correction service.

After initialization and convergence, PPP positioning accuracy can typically reach 0.1–0.6 m. Outside the QZSS service coverage area, PPP positioning can be achieved through network-based correction services, such as NTRIP.

![](../../../images/ma-10p/v2/madoca-ppp-service-area.png)

With its built-in positioning engine, it enables robust PPP positioning based on MADOCA services, making it ideal for various positioning projects within the service coverage area.

The MA10P-V2 supports both Bluetooth Low Energy (BLE) and USB connectivity, and can also output positioning data via a serial interface.

It is compatible with a wide range of popular GIS and field data collection applications.

### Supported Software

- SW Maps: free GIS and mobile mapping app for geographic data collection, mapping, KML, shapefiles, and more.
- QField: professional mobile GIS application for field surveying, geospatial data collection, and management.
- ROLAVICam: mobile capture application for photogrammetry, videogrammetry, and field documentation.

## Key Features

- D10P-based high-precision PPP receiver
- Supports QZSS PPP services via QZS6C
- Supports GPS, QZSS, Galileo, BDS, and GLONASS on L1/L5
- Works with MADOCA correction services
- Supports USB serial and TTL UART output
- Designed for real-time positioning applications

>The built-in QZS6C now supports receiving all satellites providing L6D services, with 24-hour coverage of Pattern 1 and Pattern 2 data.

## Order info

| P/N               | Specifications                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| MA10P-V2-PPP           | GPS/QZSS/BDS/Galileo, QZSS/MADOCA PPP service  |
| MA10P-V2-CLAS           | GPS/QZSS/Galileo, QZSS/CLAS service, only available in Japan|

## Specifications

| Parameter                | Specifications                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| Constellations           | GPS, QZSS, BDS, Galileo                                                                         |
| Channel                  | 128 hardware channels                                                                           |
| Update rates             | 1Hz                                                                                             |
| Position accuracy        | GNSS 1.5m <br> PPP 0.1-0.6m, coverage time 5-15 minutes                                     |
| Reliability              | >99.9%                                                                                         |
| Protocol                 | NMEA-0183                                                                                       |
| Baudrate                 | 230400 bps, by default                                                                          |
| Operating condition      | Main supply 4.75-5.25V                                                                          |
| Serial                   | UART, 6 pins, 1.25mm pitch                                                                      |
| Interface                | BLE serial,USB,UART                                                                             |
| Environmental conditions | Operating temp. -40°C to +85°C `<br>`Storage temp. -40°C to +90°C `<br>`Humidity 95% RH |

## Hardware

MA10P-V2 must use a GNSS antenna that supports L1, L2, L5, and L6. The L6 band is used to receive PPP correction service signals.

The bundled AT400 antenna supports reception across all bands and all signals.

If you use another antenna, please check the antenna specifications carefully.

## Quick start

This page is for the MA10P-V2 product only. For the MA-10P series, please refer to [this page](../MA-10P-V1/).

The MA10P-V2 front panel is shown below:

- On MA10P-V2-CLAS firmware 0.8.0.150, press and hold F1 for more than 5 seconds to switch between Wi-Fi and BLE. On earlier firmware, F1 and F2 have no assigned function.
- The BT LED indicates the Bluetooth connection. MA10P-V2 supports BLE, and you can connect with apps such as SW Maps, QField, or RolaviCam. SW Maps and QField also support iOS.
- The Mode LED indicates the operating mode. For MA10P-V2, only the green mode is used.
- The Stat LED indicates the current positioning status. Red means single-point positioning, flashing green means RTK Float, and solid green means RTK Fixed.

![](../../../images/ma-10p/v2/ma10p-v2-main-lines.png)

Limitations:

- When external QZSS/correction data are input, only DGS-format data streams are supported. Raw L6D Frame data are not currently supported.
- MADOCA version(MA10P-V2-PPP) only support PPP/RTK float mode w/o PPP-AR.
- CLAS version(MA10P-V2-CLAS) support CLAS/PPP-RTK.

### WiFi connection

Search for the `NANO_RTK_xxxx` WiFi hotspot and connect using the password `datagnss`. 

After connecting, open `192.168.4.1` to configure the web page.

>You can configure up to four WiFi networks. After setup, the receiver will automatically connect to your local WiFi station at startup. To check its IP address, connect to the AP and open `192.168.4.1`.

MA10P-V2 supports CLAS/MADOCA positioning using corrections provided by the built-in QZS6C service. Supported positioning modes may vary by model.

### QZSS / L6 correction

By default, L6 correction data comes from `Internal`, as shown below:

![](../../../images/ma-10p/v2/web-rtk-correction-source.png)

You can also select other data sources, such as `TCP Client`, `NTRIP Client`, or `Bluetooth`.

When `Bluetooth` is selected, you can use Android or iOS devices to inject correction data through an app.

> DATAGNSS provides free DGS-format L6D/L6E NTRIP data stream services for customers in Japan. To use this service, apply for an NTRIP client account at [https://caster.gnsslab.net](https://caster.gnsslab.net).

Through this service, we provide observation data for all in-orbit satellites on L6D/L6E, including:

  195 QZS04 (L6D P1)

  196 QZS1R (L6D P2)

  199 QZS03 (L6D P1)

  200 QZS06 (L6D P3)

  204 QZS02 (L6E   )

  205 QZS06 (L6E   )

  206 QZS1R (L6E   )

  209 QZS03 (L6E   )

  210 QZS06 (L6E   )

The above data is generated by [PocketSDR 4CH](https://www.datagnss.jp/products/pocketsdr-gnss-receiver).

### Data output

MA10P-V2-CLAS firmware 0.8.0.150 outputs NMEA over USB serial (`SERIAL-B`). Wi-Fi is the default wireless mode. With the other firmware covered below, the default NMEA outputs are USB serial (`SERIAL-A`) and BLE.

Starting with firmware version `1.0.8.1498`, the 6P UART can output a single stream containing both RTCM3 observations and DGS/L6 correction data. On the Advanced page (`/advanced.html`), enable **RTCM3 Output**. Under **QZS6C / L6** → **Forward L6 Data**, check **Mix L6 data into main GNSS stream (BLE/6P)** and click **Apply**.

![Forward L6 Data options, including Mix L6 data into main GNSS stream (BLE/6P)](../../../images/ma-10p/v2/forward-l6-mixed-stream.png)

#### Serial port

For USB NMEA output, set the baud rate to 230400 bps. In Device Manager, select `SERIAL-B` for MA10P-V2-CLAS firmware 0.8.0.150, or `SERIAL-A` for the firmware shown in the screenshot below.

![USB Serial port](../../../images/ma-10p/v2/usb-serial-com-port.png)

By default, NMEA can also be output through the 6P UART for use with other TTL devices. If you do not need this function, you can ignore it.

When you connect the [USB-to-Serial Converter Board](https://www.datagnss.com/collections/accessories/products/usb-to-serial-convert-board-for-rtkftdi-232r) to a USB power source, it can power the MA10P-V2 through the 6P UART connector. A separate USB Type-C cable for the receiver is optional in this setup.

With firmware version `1.0.8.1498` or later, find **Forward L6 Data** under **QZS6C / L6** on the Advanced page (`/advanced.html`). In **L6 output ports**, check **6P UART**, **USB(SERIAL-B)**, or both. Both ports support **DGS/L6** output at 115200 bps and can output the same stream simultaneously. Starting with firmware version `1.0.8.1498`, you can also configure the 6P UART to use a different baud rate. Click **Apply** to save the settings.

In AP mode, open `http://192.168.4.1/advanced.html`.

>The `advanced.html` page contains many advanced configuration options. In most cases, you do not need to change them.


If you know the MA10P-V2 IP address, like 10.10.168.197, you could navigate to this page `http://10.10.168.197/advanced.html` 

#### Raw data and L6 subframe

> **Note:** Starting with firmware version `1.0.8.1498`, the MA10P-V2 supports outputting raw GNSS observations and L6 correction data simultaneously over USB.

Open the Advanced page (`/advanced.html`) and configure both outputs.

1. Enable **RTCM3 Output**. Receive the RTCM3 observation stream on USB `SERIAL-A` at 230400 bps.
2. Under **Forward L6 Data**, select **USB(SERIAL-B)**. Receive the **DGS/L6** stream on USB `SERIAL-B` at 115200 bps.
3. Click **Apply** to save the settings.

For testing with external software, we recommend [MRTKLIB](https://github.com/h-shiono/MRTKLIB), which supports the DGS format by default.

## MA10P-V2-CLAS Field Test Reports

- [English field test report (PDF, updated December 18, 2026)](./whitepaper/MA10P-V2-CLAS_Field_Test_White_Paper_en.pdf)
- [Japanese field test report (PDF, updated December 18, 2026)](./whitepaper/MA10P-V2-CLAS_Field_Test_White_Paper_ja.pdf)

The static test and first two test rounds used MA10P-V2-CLAS firmware `0.8.0.150.80d2f0`; the third round used `0.8.0.154.11186e`.

## Notes

- Use the receiver in an open-sky environment for best PPP performance.
- Accuracy and convergence time depend on antenna quality, sky visibility, and service conditions.
