---
title: "PPK with the NANO RTK Receiver Pro"
---

# PPK with the NANO RTK Receiver Pro

Post-Processed Kinematic (PPK) positioning combines raw GNSS observations from the rover with observations recorded at a reference station during the same time period.

## Why use PPK?

In the field, you may be unable to receive real-time RTK corrections from a base station, for example in areas with poor mobile coverage. With PPK, you can record raw GNSS data with the rover during the survey. Back at the office, process your SW Maps project in PPK Online using base station observations from the same time period.

## What you need

- NANO RTK Receiver Pro
- AT400 antenna or a helix antenna for RTK
- Android phone with [SW Maps](https://aviyaantech.com/SwMaps/index.html), the recommended app for recording
- A RINEX observation file or RTCM3 recording from a nearby base station that covers the full rover recording session

## 1. Set the receiver to PPK mode

Connect the antenna and open the receiver's web configuration page. Select **PPK** mode and apply the setting. In this mode, the receiver outputs both NMEA messages and raw GNSS data.

![PPK option in the NANO RTK Receiver's GNSS mode menu](/images/gnss/nano/nano-rtk-ppk-mode.png)

## 2. Record the rover data in SW Maps

1. Open SW Maps on Android and go to the GNSS receiver connection screen.
2. Select your NANO RTK Receiver Pro and enable **Log to File**.
3. Tap **Connect** and collect your field data with the receiver connected.
4. Disconnect the receiver in SW Maps when you finish collecting data.

![Log To File checkbox on the SW Maps GNSS connection screen](/images/gnss/nano/sw-maps-log-to-file.png)

## 3. Export the SW Maps project

In SW Maps, open **Export Project** → **Project** and save the project as a `.swmz` file. Make sure the export includes the raw GNSS log recorded in step 2. Have the `.swmz` file and the base station file ready.

## 4. Process the project in PPK Online

1. Open [PPK Online](https://online.gnsslab.net/ppk/). Under **Rover input**, select **SW Maps project (.swmz)** and add your file under **Rover: SW Maps project**. Check that the tool lists the **Raw data** log after loading the project.
2. Add the base station file under **Base**.

   ![PPK Online with the SW Maps project and base station file loaded](/images/gnss/nano/ppk-online-sw-maps-import.png)

3. Click **Process**. In **SW Maps features**, check **Vertices updated** to see how many survey points and line or polygon vertices received PPK positions. Look for **Updated** in the **Result** column to see which ones changed. You can also download the corrections CSV.

   ![PPK Online results showing 8 of 16 vertices updated, with Updated rows marked by red arrows](/images/gnss/nano/ppk-online-sw-maps-results.png)

4. Download the processed `.swmz` file from **SW Maps features**. In SW Maps, choose **Import Project** and select the downloaded file.
