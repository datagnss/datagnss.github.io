---
title: "NANO RTK Receiver Pro"
date: 2025-01-10
---

## 1. Overview

<div class="blocknote">
  <div class="blocknote__title">Firmware Upgrade Recommended</div>
  <div class="blocknote__body">
    <p>We recommend that all users upgrade to firmware <strong>1.0.8.1497 or later</strong>. Starting with version 1.0.8.1497, you can update firmware directly online through the receiver's web interface. This release also includes numerous performance improvements.</p>
  </div>
</div>

![NANO RTK Receiver](../../../images/gnss/NANO-RTK-with-case-ant-bg-760x.png)

The new-generation NANO RTK Receiver is redesigned around the D10P RTK module and the ESP32-S3 chipset.

It delivers stronger performance and gives you more room to develop your own applications.

It supports Bluetooth BLE serial, USB serial, and 6P connector serial access.

It also works with iPad and iPhone devices.

Thanks to the ESP32-S3 platform, the new generation NANO RTK Receiver can support more advanced features.

For example, it can connect directly to a Wi-Fi hotspot so you can view and configure device parameters from a web page.

It also supports online firmware updates through the web interface.

[**Try the NANO RTK Pro Web Simulator**](/gnss/rtk_receiver/NANO/demo/)

Explore the receiver interface and simulate an RTK fix without connecting hardware.

![](../../../images/gnss/nano/nano-web-main-00.png)

## 2. Features

- ESP32-S3 based platform with stronger performance and more room for custom development
- Bluetooth BLE serial, USB serial, and 6P connector serial access
- Wi-Fi hotspot connection for browser-based configuration and status monitoring
- Online firmware update support through the web interface
- Compatible with iPad and iPhone devices
- Easy setup with Wi-Fi AP mode
- Designed for rover and field applications with flexible integration options

### 2.1 Hardware Description

| Hardware Version | Web Page Version | Latest Version |
| --- | --- | --- |
| V3.2 | NANO RTK Receiver Pro | [Update firmware with NANO RTK Flasher](../nano-rtk-flasher-user-guide/#update-your-device) |
| V3.5 | NANO RTK Receiver v3.5 | [Online firmware flasher](https://nano.gnsslab.net/flasher/) |

**Online firmware updates**

Starting with firmware version `1.0.8.1497`, open **Firmware Update** in the NANO web interface to start an online update. The receiver downloads and installs the firmware automatically.

Future firmware releases will be available through **Firmware Update**. Separate firmware downloads will no longer be published.

**Hardware identification**

[How to identify V3.2 and V3.5](../find-v32-and-v35/)

**Interactive 3D Model**

Explore the receiver, connectors, and antenna from different angles.

<iframe src="/nano-s3-rtk/NANO-RTK-3D/"
    title="NANO RTK Receiver interactive 3D model"
    loading="lazy"
    style="display: block; width: 100%; height: clamp(420px, 65vw, 560px); border: 1px solid #dce3e9; border-radius: 8px;"
    allowfullscreen></iframe>

<p><a href="/nano-s3-rtk/NANO-RTK-3D/" target="_blank" rel="noopener noreferrer">Open 3D model in a new tab</a></p>

### 2.2 Supported software

#### SW Maps

[SW Maps](https://aviyaantech.com/swmaps/) is a free GIS and mobile mapping app for collecting, presenting and sharing geographic information. tiles, KML files, shapefiles and more!

#### QField

[QField](https://qfield.org/) is the leading professional fieldwork app used in enterprise settings for efficient geospatial data collection and management. As a Digital Public Good, QField not only excels in professional applications but also contributes significantly to advancing at least six of the United Nations Sustainable Development Goals (SDGs) , promoting a more sustainable and equitable future.

#### ROLAVICAM

[ROLAVICam](https://www.rolavisurveyor.com/en/software.html) enables mobile capture for photogrammetry, videogrammetry, and field evidence documentation, helping teams record project conditions directly on site.

#### GPS TrackMaker

[GPS TrackMaker](https://trackmaker.com/en/support/nano-rtk-pro/) is a mapping application that records tracks and waypoints on Android and iOS and syncs them with its Windows desktop software. The mobile app supports RTK GNSS receivers for field data collection.

#### BoundaryFinder

[BoundaryFinder](https://boundaryfinder.co.uk/buy-a-gnss-receiver) is a web-based tool for viewing and navigating property boundaries in England and Wales. It can display live position from the NANO RTK Receiver over USB in desktop Chrome or Edge.

Most software that can read standard NMEA 0183 sentences over USB serial or Bluetooth Low Energy (BLE) can work with the NANO RTK Receiver. The receiver outputs GGA, GSA, GSV, GST, and RMC sentences by default. If you have trouble using the receiver with your software, contact the software provider or [contact DATAGNSS](https://www.datagnss.com/pages/contact-us).

If you develop software that already works with the NANO RTK Receiver or supports GNSS receivers via USB serial or Bluetooth Low Energy (BLE), please [contact us](https://www.datagnss.com/pages/contact-us).

## 3. Quick Start

<!-- How to Quickly Use NANO RTK Device for RTK Survey -->
[How to Quickly Use NANO RTK Device for RTK](../nano-rtk-receiver-pro-guide/)


{% capture note_firmware_version %}
Many screenshots and descriptions below are based on firmware from version 1.0.6.dev.300. If your version differs, please refer to the actual behavior of your device's firmware.
{% endcapture %}
{% include blocknote.html title="Note" content=note_firmware_version %}

### Package contents

Each option includes one NANO RTK Receiver Pro, one USB Type-A to USB-C cable (1 m), one 6-pin GH 1.25 mm cable and one 6-pin GH 1.25 mm to Dupont 2.54 mm cable.

| SKU | Additional items included |
| --- | --- |
| NANO-DG-95-15 | None. Supply your own antenna. |
| NANO-RTK-15-H01 | One Helix antenna and one USB-C cable |
| NANO-DG-1206-KITS-H01 | One Helix antenna and one USB-C cable |
| NANO-DG-1206-KITS-A2 | One AT400 antenna, one 1.5 m RF cable and one antenna mounting adapter |
| NANO-PRO-KITS-A5 | One Helix antenna, one 25 cm handheld rod and one accessory set (universal clamp, L-bracket and 1/4-inch screw) |

Compare current kits and local prices in the [international store](https://www.datagnss.com/pages/rtk-receiver-comparison) or [Japan store](https://www.datagnss.jp/pages/rtk-receiver-comparison).

The 6P cable is used to connect the NANO RTK Receiver to other devices, such as Ardupilot or PX4.


{% capture default_configuration_note %}
- USB UART Baud rate: 230400bps
- 6P UART Baud rate: 230400bps
- Output protocol: Rover mode, NMEA 1Hz(GGA,GSA,GSV,ZDA,GST,RMC)
{% endcapture %}
{% include blocknote.html title="Default configuration" content=default_configuration_note %}

### 3.1 Configuration and PINOUT

![NANO RTK Receiver Connector](../../../images/gnss/nano/nano-rtk-rcv-connector-00.png)

From Left to right:

`5V` `RxD` `TxD` `SCL` `SDA` `GND` 

Connector model : JST, GH1.25, 6P

{% capture note_6p_connector %}
- 6P connector is used to connect to other devices, such as radio devices, or Ardupilot.
- 6P UART Baud rate: 230400bps
{% endcapture %}
{% include blocknote.html title="Note" content=note_6p_connector %}

Type C connector is used to connect to Host devices, such as Phone, iPad, or PC.

USB driver is required to be installed when connecting to PC.

[CH34x USB Serial Port Driver](../../../rtk-board/files/drivers/Windows-CH340-Driver.zip)

{% capture note_usb_uart %}
- USB UART Baud rate: 230400bps
- If you want to change this baud rate, please refer to this link: [change baud rate](../../../common/common_config_uart_baud_rate.md)
{% endcapture %}
{% include blocknote.html title="Note" content=note_usb_uart %}

### 3.2 Connect your NANO RTK Receiver

NANO RTK Receiver can be connected via:
- USB
- Bluetooth (BLE)
- WiFi connection

#### 3.2.1 **Bluetooth (BLE) connection**

NANO RTK Receiver supports Bluetooth (BLE) connection. 

SW Maps / QField / ROLAVICam are the professional GIS data collection software that supports Bluetooth (BLE) connection. It supports NANO RTK Receiver.

The default BLE broadcast name is "NANO_RTK_xxxx", where "xxxx" is the last 4 digits of the MAC address.

![](../../../images/gnss/nano/sw_ble_conn_00.png)

#### 3.2.2 **WiFi connection**

NANO RTK Receiver supports WiFi connection. It support WiFi AP mode and WiFi sta mode.

In WiFi AP mode, you could connect the NANO RTK Receiver's WiFi from your phone or PC, which is act as a device like router. 

WiFi sta mode is used to let the NANO RTK Receiver toconnect to a WiFi hotspot or office WiFi SSID. Then NANO RTK Receiver will get the IP address from the WiFi router or your hotspot.

![](../../../images/gnss/nano/nano_wifi_ap_00.png)

![](../../../images/gnss/nano/nano_sta_mode_00.png)

NANO RTK Receiver support above two modes by default.

In default configuration, the NANO RTK Receiver will start a WiFi AP with SSID: "NANO_RTK_xxxx" and password: "datagnss".

When powered on, the NANO RTK Receiver will automatically operate in AP mode, creating a hotspot with the SSID `NANO_RTK_XXXX` and the password `datagnss`.

You can connect to this hotspot using your smartphone or laptop. Then, open a browser and enter the URL `192.168.4.1` to access the web page of the NANO RTK Receiver.

![Connect NANO's AP](../../../images/gnss/nano/connect_ap_01.png)

After opening, the webpage appears as shown below:

![](../../../images/gnss/nano/nano_web_main_00.png)

{% capture note_ap_hotspot %}
you cannot use a phone to both connect to the NANO's AP and act as the Wi‑Fi hotspot at the same time. You will need two devices: one to connect to the NANO and another to serve as the Wi‑Fi hotspot.
{% endcapture %}
{% include blocknote.html title="Note" content=note_ap_hotspot %}

![WiFi connection](../../../images/gnss/nano/wifi_conn_00.png)

Tap `Settings` - `Scan` Button, to scan and get the available  WiFi SSID list:

![WiFi List](../../../images/gnss/nano/connect_wifi_01.png)

Then select the SSID, input the password, then press `connect` or `save and reboot`.

![](../../../images/gnss/nano/wifi_conn_02.png)

When wifi sta connected, the NANO RTK Receiver will start to get the IP address from the router. The IP address will be displayed on the web page.

You could see the IP address(10.10.168.120) on the above screenshot.

Now you can open web browser, input the IP address (http://10.10.168.120) to view the NANO RTK Receiver's status with a PC or phone in the same LAN network.

#### 3.2.3 **USB connection**

NANO RTK Receiver supports USB UART connection on Android phone or Android tablet, or PC.

![](../../../images/gnss/nano/usb_conn_00.png)


### 3.3 Config NANO RTK Receiver

In both WiFi AP mode or WiFi Sta mode, you could login to the NANO RTK Receiver's web page to configure the NANO RTK Receiver.

Login to the NANO RTK Receiver's web page.

- **Homepage**

![](../../../images/gnss/nano/nano_web_main_00.png)

- **GNSS**

For the GNSS section, there are three modes available in the dropdown menu: `Base`, `Rover` and `Unconfigured`.

In default, the mode is `Rover`.


![](../../../images/gnss/nano/nano-web-gnss.png)


>**Base**
In Base mode, the module will automatically be set to Base mode upon startup. At this time, you can also configure how the Base coordinate is obtained.

![](../../../images/gnss/nano/gnss_settings_01.png)

The Base Coordinate supports three modes:

![](../../../images/gnss/nano/gnss_settings_02_base_coordinate.png)

>**Rover**
In Rover mode, the module will automatically be set to Rover mode upon startup.

>**Unconfigured**
In Unconfigured mode, the module will not perform any operations upon startup.
This mode is suitable for scenarios where users need to control the module themselves. 
In this case, users can connect the Type-C port to a computer, use Satrack to configure the module, and save the configuration. Upon the next startup, the module's configuration will remain unchanged.

- **Settings**

![](../../../images/gnss/nano/nano-web-settings.png)

In settings, you can configure the following parameters:

>**WiFi Settings**
Configure the WiFi SSID and password.

>**RTCM Correction Source**
Configure the RTCM correction source.

![](../../../images/gnss/nano/rtcm_corr_source_01.png)

>**External Port**
>Configure the external port.
>- Swap Rx and Tx
>- Baud rate, in default, it is 230400bps.

- **System**

![](../../../images/gnss/nano/sys_info_01.png)

### 3.4 Feed RTCM correction data to NANO RTK Receiver

NANO RTK Receiver support to get RTCM data from the following source: 
- Bluetooth
- USB UART
- NTRIP Client
- TCP Client*
- 6P Connector.

>from ver 1492, support tcp client to get rtcm data.

#### 3.4.1 Feed RTCM data via Bluetooth

If you connect the NANO RTK Receiver via Bluetooth(BLE), you could feed RTCM data to the NANO RTK Receiver via software like SW Maps.

![](../../../images/gnss/nano/sw_ntrip_conn_02.png)

![](../../../images/gnss/nano/sw_ntrip_conn_00.png)

Then after the RTCM data is received, the NANO RTK Receiver will start to do **RTK positioning**.

#### 3.4.2 Feed RTCM data via USB UART

If you connect the NANO RTK Receiver via USB UART in SW Maps, you could feed RTCM data to the NANO RTK Receiver via software like above section **3.4.1 Feed RTCM data via Bluetooth**.


#### 3.4.3 Feed RTCM data via WiFi connection

If you have configured the NANO RTK Receiver to connect to a WiFi hotspot, you could let NANO RTK Receiver to get RTCM data to from NTRIP caster by NANO RTK Receiver itself.

The NANO RTK Receiver will start to get RTCM data from NTRIP caster automatically when it is connected to a WiFi hotspot.

Follow the **3.2.2 WiFi connection** to connect the NANO RTK Receiver to a WiFi hotspot or MiFi.

Then open web browser, input the IP address (like our example  http://10.10.168.120)

Then navigate to the `GNSS` page, and set the `NTRIP client` to be enabled. then input the ntrip client parameters.

Then Apply it.

The NANO RTK Receiver will start to get RTCM data from NTRIP caster automatically.

Now you could navigate to main page, and you will see the ntrip client connection status is `Connected` and Rx data rate.

![](../../../images/gnss/nano/web_status_01.png)

#### 3.4.4 Base Station Data Stream Requirements

In Rover mode, the NANO RTK Receiver requires a base station correction stream with the following messages.

- **RTCM version** — RTCM 3.x.
- **Base station position** — RTCM 1005 or 1006.
- **GNSS observations** — Continuous MSM4, MSM5, MSM6, or MSM7 messages. One of these MSM formats is sufficient for each constellation in the stream.

**Supported constellations and signals by receiver version**

| Constellation | L1 + L5 version | L1 + L2 version |
| --- | --- | --- |
| GPS / QZSS | L1 C/A, L5 | L1 C/A, L2 |
| Galileo | E1, E5a | E1, E5b |
| BeiDou | B1I, B2a | B1I, B2I |
| GLONASS | G1 | G1, G2 |

> **Default shipping configuration** — We ship the **L1 + L5** version by default and recommend it for most users. The modern L5 signal design improves resistance to interference and helps reduce multipath errors. If your correction service provider confirms that you need **L1 + L2**, or if you know your setup specifically requires it, request the **L1 + L2 version** in your order notes.

Before using a correction stream, ask your correction service provider, CORS operator, or base station operator to confirm that the stream meets the RTCM message requirements above and carries observations for the constellations and signals listed for your receiver version.

##### Check base stream compatibility

To check whether your base station's RTCM 3.x stream meets these requirements, open the [RTCM Stream Analyzer](https://online.gnsslab.net/rtcm). Load your base stream, open the **Compatibility** tab, and select the receiver profile that matches your NANO RTK Receiver. Check the compatibility result as shown below.

![RTCM Stream Analyzer Compatibility tab showing a Compatible result for the NANO RTK L1+L5 draft profile](/images/gnss/nano/rtcm-base-stream-compatibility.png)

### 3.5 Work with Android device

Follow section 3.1.2, then connect the receiver to your Android device with a compatible USB-C data cable. For a wired connection, select USB serial in your app.


### 3.6 Work with iPad and iPhone devices

The details operation steps refer to the below link:

[NANO RTK Receiver Surveying and Mapping Kits](https://docs.datagnss.com/gnss/rtk_receiver/surveying-and-mapping-kits/)

![NANO RTK Receiver Surveying and Mapping Kits](../../../images/rtk/surveying-and-mapping/nano-surveying-kits.png)

![NANO RTK Receiver Surveying and Mapping Kits](../../../images/rtk/surveying-and-mapping/nano-surveying-kits-ipad.png)


## 4. Update firmware

### 4.1 update firmware from web [Recommended]

Starting with firmware version `1.0.8.1497`, the NANO RTK Receiver v3.5 automatically checks for newer official firmware when you open **Update** and select **Online Update**.

When a newer version is available, the receiver downloads and verifies it automatically. Once the page shows **Ready to update**, select **Update firmware** to install it.

![NANO RTK Receiver v3.5 showing a newer official firmware version ready to install and the Update firmware button](../../../images/gnss/nano/firmware-online-update.png)

## 5. Resources

- [Download the NANO RTK Receiver v3.5 3D model (STEP, ZIP)](/gnss/rtk_receiver/NANO/nano_rtk_receiver_v35.zip)
