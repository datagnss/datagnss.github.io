---
title: "MA10P-V2 Firmware Update"
date: 2026-12-14
---

# MA10P-V2 Firmware Update

[Download the MA10P-V2 PPP-RTK firmware ZIP](../fw/ma10p.v2.ppprtk.0.8.0.150.2a1669.zip)

Extract the ZIP and choose the file for your update method.

- `ppprtk-0.8.0.150.2a1669-full-8MB.bin` for **NANO RTK Firmware Update** in the browser over USB **SERIAL-B**.
- `ma10p.v2.ppprtk.0.8.0.150.2a1669.dgfw` for **Firmware Update** on the receiver's web interface over Wi-Fi.

Both methods run in a web browser. Use the firmware package for your **MA10P-V2** model and keep the receiver powered until the update completes.

## 1. NANO RTK Firmware Update over USB

1. Connect the receiver to your computer with a USB-C data cable. In Windows **Device Manager**, expand **Ports (COM & LPT)** and note the COM number next to **USB-Enhanced-SERIAL-B CH342**. **SERIAL-B is the only USB port for firmware flashing.**
2. Open [NANO RTK Firmware Update](https://nano.gnsslab.net/flasher/) in desktop Chrome or Edge. Select **Browse…**, choose the COM port for **SERIAL-B**, then click **Connect**.
3. Under **Firmware Files**, keep **Combined bin** enabled at offset `0x0`. Select **Local**, click **Choose .bin**, and select the full `.bin` firmware file you downloaded. If it came in a ZIP archive, extract the `.bin` file first.
4. Click **Flash** and wait for the tool to report completion. Full-image flashing clears the receiver's saved configuration.

## 2. Update from the Receiver Web Interface over Wi-Fi

1. Extract the `.dgfw` file from the firmware ZIP for your model before uploading.
2. Connect to the receiver's Wi-Fi hotspot and open `http://192.168.4.1`. If the receiver is already on your network, open its local IP address.
3. Open **Firmware Update**. If the page has a **Manual Upload** tab, select it. Choose the extracted `.dgfw` file and start the update.
4. Wait for the update to finish and the receiver to restart. Reconnect to the receiver and check the firmware version.

![Receiver Firmware Update page with the Manual Upload tab](../../../../images/gnss/nano/firmware-online-update.png)

The screenshot shows the Firmware Update interface on a NANO RTK Receiver v3.5 as a reference.

## Verify the installed firmware

After either update method, reconnect to the receiver and open **Firmware Update** in its web interface. For the firmware package linked above, **Current Firmware** should show `0.8.0.150.2a1669`.

![MA10P-V2 receiver showing Current Firmware 0.8.0.150.2a1669 after the update](../../../../images/ma-10p/v2/firmware-version-2a1669.png)
