(() => {
  const $ = (id) => document.getElementById(id);
  const modes = ['Rover', 'Base', 'Unconfigured', 'Custom', 'RawData', 'PPK'];
  const fixes = {
    0: 'No Fix',
    1: 'Single',
    2: 'DGPS',
    4: 'RTK Fixed',
    5: 'RTK Float',
  };
  const defaults = () => ({
    gnss: {
      mode: 0,
      config: { output_rate: 1 },
      survey_default: { min_duration: 60, acc_limit: 5000 },
      fixed_base: {
        mode: 2,
        survey: { min_duration: 60, acc_limit: 5000 },
        llax: { lat: '0', lon: '0', alt: '0' },
      },
    },
    rtcm: { source: 0 },
    wifi: { sta: { ssid: '' } },
    ntrip: {
      client: {
        enabled: false,
        server: '',
        port: 2101,
        mountpoint: '',
        user: '',
        password: '',
        ver: 1,
        send_gga: true,
      },
      server: {
        enabled: false,
        server: '',
        port: 2101,
        mountpoint: '',
        source: 0,
        auth: '',
      },
    },
    external_port: {
      baud: 230400,
      swap_rx_tx: false,
      gnss_output: true,
      output_to_telemetry: false,
      radio_detection_supported: false,
    },
    tcp_server: { enabled: false, port: 9000 },
    system: {
      supported_baud_rates: [
        9600, 38400, 57600, 115200, 230400, 460800, 921600,
      ],
    },
    hardware: { is_nano_v35d: false, rtcm3_output_supported: true },
  });
  let config = defaults(),
    tcpClient = { enabled: false, host: '', port: 0 },
    profiles = [];
  let advanced = {
    ble_custom_name: '',
    ble_default_name: 'NANO_RTK_DEMO',
    oled_supported: false,
    is_nano_v35d: false,
    uart_ble_merge_supported: false,
    rtcm3_output_supported: true,
    rtcm3_output_enabled: false,
    rtcm3_output_eph: false,
    incoming_stats_enabled: true,
    survey_min_duration: 60,
    survey_acc_limit: 5000,
    survey_defaults: { min_duration: 60, acc_limit: 5000 },
  };
  let power = true,
    booting = false,
    fix = 1,
    bt = false,
    started = Date.now(),
    timers = [];
  let correctionPhase = 'idle',
    correctionSince = 0;
  const correctionSources = [
    'Bluetooth',
    'External Port',
    'NTRIP Client',
    'TCP Client',
  ];
  const subscribers = new Set();
  const leds = {};
  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }
  function setFix(value) {
    fix = Number(value);
    paint();
    broadcast();
  }
  function stopCorrections() {
    clearTimers();
    correctionPhase = 'idle';
    correctionSince = 0;
    if (fix !== 0) fix = 1;
  }
  function setSource(value) {
    value = Number(value);
    if (value !== config.rtcm.source) stopCorrections();
    config.rtcm.source = value;
    if (value !== 2) config.ntrip.client.enabled = false;
    if (value !== 3) tcpClient.enabled = false;
  }
  function connectCorrections() {
    if (!power || booting) return;
    if (correctionPhase !== 'idle') {
      stopCorrections();
      paint();
      broadcast();
      return;
    }
    if (config.rtcm.source === 2 && !config.ntrip.client.enabled) {
      $('correction-state').textContent = 'Enable NTRIP Client in GNSS first.';
      return;
    }
    if (config.rtcm.source === 3 && !tcpClient.enabled) {
      $('correction-state').textContent = 'Enable TCP Client in GNSS first.';
      return;
    }
    clearTimers();
    correctionPhase = 'connecting';
    correctionSince = 0;
    if (config.rtcm.source === 0) bt = true;
    fix = 1;
    paint();
    broadcast();
    receiver.src = 'receiver.html';
    timers.push(
      setTimeout(() => {
        correctionPhase = 'receiving';
        correctionSince = Date.now();
        paint();
        broadcast();
      }, 1000),
      setTimeout(() => {
        setFix(5);
      }, 3500),
      setTimeout(() => {
        setFix(4);
      }, 8500),
    );
  }
  function status() {
    const uptime = Math.floor((Date.now() - started) / 1000),
      connected = correctionPhase === 'receiving';
    const correctionSeconds = connected
      ? Math.max(1, Math.floor((Date.now() - correctionSince) / 1000))
      : 0;
    const acc = fix === 4 ? 0.018 : fix === 5 ? 0.42 : fix === 1 ? 1.8 : 0;
    const count = uptime * config.gnss.config.output_rate;
    const sourceKey = ['bt', 'serial2', 'ntrip', 'tcp_client'][
      config.rtcm.source
    ];
    const wifi = !!config.wifi.sta.ssid;
    let position = {
      fix_status: fix,
      fix_status_text: fixes[fix],
      lat: 35.681236,
      lon: 139.767125,
      height: 42.173,
      rtcm1005_ready: config.gnss.mode === 1,
    };
    if (config.gnss.mode === 1 && config.gnss.fixed_base.mode === 0) {
      let l = config.gnss.fixed_base.llax;
      position = {
        ...position,
        lat: Number(l.lat),
        lon: Number(l.lon),
        height: Number(l.alt),
      };
    }
    return {
      type: 'status',
      schema: 2,
      device: {
        model: 'NANO RTK Receiver Pro',
        partno: 'NANO-RTK-15',
        firmware: 'Web simulator',
        gnss_version: 'Demo GNSS',
        id: 'DEMO',
        uptime,
      },
      uptime,
      system: { cpu: { usage_percent: 12, temp_c: 42.5 } },
      extended: { memory: { total: 327680, free: 215000, usage_percent: 34 } },
      network: {
        wifi: {
          connected: wifi,
          ssid: config.wifi.sta.ssid,
          ip: wifi ? '192.0.2.10' : '0.0.0.0',
          rssi: -48,
        },
      },
      gnss: {
        mode: config.gnss.mode,
        position,
        quality: {
          satellites: fix ? usedSatellites.size : 0,
          hdop: fix ? 0.42 : 0,
          pdop: fix ? 0.83 : 0,
          age: connected ? 1.2 : 0,
          lat_accuracy: acc,
          lon_accuracy: acc,
          alt_accuracy: acc * 1.7,
        },
        time: {
          utc:
            new Date().toISOString().slice(11, 19).replaceAll(':', '') + '.0',
        },
        svin: { dur: uptime, acc: 1200, valid: uptime >= 60 },
        total_bytes: count * 480,
        rate_bps: 480 * config.gnss.config.output_rate,
        packet_counts: {
          gga: count,
          gsa: count,
          gsv: count,
          rmc: count,
          gst: count,
        },
        incoming_bytes: connected
          ? { [sourceKey]: correctionSeconds * 1000 }
          : {},
        incoming_packet_counts: connected
          ? {
              rtcm1005: correctionSeconds,
              rtcm1077: correctionSeconds,
              rtcm1097: correctionSeconds,
              rtcm1127: correctionSeconds,
            }
          : {},
      },
      services: {
        ntrip_client: {
          ...config.ntrip.client,
          password: undefined,
          connected:
            config.ntrip.client.enabled &&
            connected &&
            config.rtcm.source === 2,
          total_bytes: config.rtcm.source === 2 ? correctionSeconds * 1000 : 0,
          rate_bps: connected && config.rtcm.source === 2 ? 1000 : 0,
        },
        ntrip_server: {
          ...config.ntrip.server,
          auth: undefined,
          connected: config.ntrip.server.enabled,
        },
        tcp_client: {
          ...tcpClient,
          connected: tcpClient.enabled && connected && config.rtcm.source === 3,
        },
        tcp_server: { ...config.tcp_server, clients: 0 },
      },
      hardware: {
        ...config.hardware,
        external_port: config.external_port,
        bluetooth: {
          connected: bt,
          name: advanced.ble_custom_name || 'NANO_RTK_DEMO',
        },
      },
      rtcm_source: config.rtcm.source,
      incoming_stats_enabled: advanced.incoming_stats_enabled,
    };
  }
  // Representative open-sky constellation from the supplied receiver
  // screenshot. In-view satellites remain independent of correction state.
  const sky = {
    G: [
      [5, 47],
      [10, 39],
      [12, 38],
      [13, 37],
      [15, 49],
      [18, 46],
      [20, 44],
      [21, 30],
      [22, 35],
      [23, 44],
      [24, 50],
    ],
    R: [
      [1, 41],
      [2, 53],
      [3, 52],
      [4, 26],
      [11, 43],
      [12, 53],
      [13, 46],
      [14, 41],
      [17, 48],
      [18, 49],
      [19, 43],
    ],
    E: [
      [2, 39],
      [3, 40],
      [7, 46],
      [8, 45],
      [13, 46],
      [15, 37],
      [25, 26],
      [26, 46],
      [29, 40],
      [30, 40],
      [33, 36],
    ],
    J: [
      [2, 40],
      [3, 45],
      [7, 40],
    ],
    C: [
      [1, 49],
      [2, 44],
      [3, 49],
      [4, 51],
      [6, 51],
      [7, 48],
      [8, 26],
      [9, 47],
      [10, 45],
      [13, 42],
      [14, 52],
      [21, 54],
      [22, 44],
      [24, 31],
      [26, 48],
      [34, 40],
      [36, 35],
      [38, 30],
      [39, 51],
      [42, 49],
    ],
  };
  const visibleSatellites = Object.entries(sky).flatMap(([sys, entries]) =>
    entries.map(([prn, snr]) => ({ sys, prn, snr })),
  );
  const usedSatellites = new Set(
    [...visibleSatellites].sort((a, b) => b.snr - a.snr).slice(0, 36),
  );
  const satellites = () => ({
    type: 'sat_view',
    source: 'nmea',
    gsa_age: 0,
    sats: fix
      ? visibleSatellites.map((sat, index) => ({
          ...sat,
          // Small, smooth fluctuations make the chart feel like live data.
          snr: Math.round(
            sat.snr + Math.sin((Date.now() - started) / 4000 + index) * 1.5,
          ),
          used: usedSatellites.has(sat) ? 1 : 0,
        }))
      : [],
  });
  function broadcast() {
    if (power && !booting) {
      const frame = status();
      for (const fn of subscribers) {
        fn(frame);
        fn(satellites());
      }
    }
  }
  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }
  function lamp(name, color, text, blink = false) {
    leds[name] = { color, lit: color !== '#51565a', blink };
    const el = $('lamp-' + name);
    el.style.setProperty('--color', color);
    el.classList.toggle('blink', blink);
    el.classList.toggle('lit', color !== '#51565a');
    $('text-' + name).textContent = text;
    $('dot-' + name).style.background = color;
  }
  function sendLeds() {
    $('model')?.contentWindow?.postMessage(
      { channel: 'nano-leds', leds },
      location.origin,
    );
  }
  function paint() {
    const off = '#51565a',
      on = power && !booting;
    lamp(
      'bt',
      on ? '#267bff' : off,
      on ? (bt ? 'Connected' : 'Waiting') : 'Off',
      on && !bt,
    );
    lamp(
      'mode',
      !power
        ? off
        : booting
          ? '#ff3333'
          : [0, 5].includes(config.gnss.mode)
            ? '#25ec54'
            : '#ffffff',
      !power ? 'Off' : booting ? 'Booting' : modes[config.gnss.mode],
    );
    lamp(
      'stat',
      !on || !fix ? off : fix === 1 || fix === 2 ? '#ff3238' : '#25ec54',
      on ? fixes[fix] : 'Off',
      on && fix === 5,
    );
    $('environment').value = String(fix);
    $('bt').checked = bt;
    $('power').textContent = power ? '⏻ Power off' : '⏻ Power on';
    $('power-state').textContent = booting
      ? 'Starting'
      : power
        ? 'Online'
        : 'Offline';
    $('overlay').hidden = on;
    $('overlay').textContent = booting
      ? 'Starting virtual receiver…'
      : 'Receiver powered off';
    $('environment').disabled = !on;
    $('bt').disabled = !on;
    $('acquire').disabled = !on;
    $('acquire').textContent =
      correctionPhase === 'idle'
        ? 'Connect corrections'
        : 'Disconnect corrections';
    $('correction-state').textContent = !on
      ? 'Receiver offline'
      : correctionPhase === 'idle'
        ? correctionSources[config.rtcm.source] + ' · Disconnected'
        : correctionPhase === 'connecting'
          ? 'Connecting ' + correctionSources[config.rtcm.source] + '…'
          : correctionSources[config.rtcm.source] +
            (fix === 4
              ? ' · RTK Fixed'
              : fix === 5
                ? ' · RTK Float — resolving ambiguities'
                : ' · Receiving RTCM');
    $('correction-state').dataset.phase = correctionPhase;
    sendLeds();
  }
  function boot() {
    stopCorrections();
    power = true;
    booting = true;
    fix = 0;
    bt = false;
    paint();
    timers.push(
      setTimeout(() => {
        booting = false;
        started = Date.now();
        fix = 1;
        paint();
        broadcast();
      }, 1200),
    );
  }
  function reset() {
    config = defaults();
    tcpClient = { enabled: false, host: '', port: 0 };
    profiles = [];
    boot();
  }
  const success = (body = {}) => ({
    status: 200,
    body: {
      success: true,
      message: 'Configuration applied successfully',
      ...body,
    },
  });
  const error = (status, error) => ({ status, body: { error } });
  function request(method, path, body = {}) {
    if (!power || booting) return error(503, 'Virtual receiver offline');
    if (method === 'GET') {
      switch (path) {
        case '/api/v1/config':
          return {
            status: 200,
            body: { data: config, meta: { version: '1.0' } },
          };
        case '/api/v1/config/advanced':
          return { status: 200, body: { data: advanced } };
        case '/api/v1/system/status':
        case '/api/v1/system/info':
          return { status: 200, body: status() };
        case '/api/v1/tcp_client/config':
          return { status: 200, body: tcpClient };
        case '/api/v1/wifi/profiles':
          return { status: 200, body: { profiles } };
        case '/api/v1/wifi/scan':
          return {
            status: 200,
            body: [
              { ssid: 'Demo Wi-Fi', rssi: -42 },
              { ssid: 'Demo Hotspot', rssi: -58 },
            ],
          };
        default:
          return error(501, 'This API is unavailable in the simulator');
      }
    }
    switch (path) {
      case '/api/v1/gnss/apply': {
        if (!modes[body.mode] || ![1, 5, 10].includes(body.output_rate))
          return error(400, 'Invalid GNSS configuration');
        config.gnss.mode = body.mode;
        config.gnss.config.output_rate = body.mode === 1 ? 1 : body.output_rate;
        if (body.msg) config.gnss.config.msg = body.msg;
        else delete config.gnss.config.msg;
        if (body.fixed_base) {
          const b = body.fixed_base;
          config.gnss.fixed_base = {
            mode: b.mode,
            survey: b.cfg_survey,
            llax: b.llax,
          };
        }
        if (Number.isInteger(body.rtcm_source)) setSource(body.rtcm_source);
        break;
      }
      case '/api/v1/rtcm/apply_source':
        setSource(body.rtcm_source);
        break;
      case '/api/v1/ntrip/client/apply':
        config.ntrip.client = {
          ...config.ntrip.client,
          ...body,
          password: '',
          ver: body.version || 1,
        };
        if (body.enabled) setSource(2);
        else if (config.rtcm.source === 2) stopCorrections();
        break;
      case '/api/v1/ntrip/server/apply':
        config.ntrip.server = { ...config.ntrip.server, ...body, auth: '' };
        break;
      case '/api/v1/tcp_client/apply':
        tcpClient = { ...tcpClient, ...body };
        if (body.enabled) setSource(3);
        else if (config.rtcm.source === 3) stopCorrections();
        break;
      case '/api/v1/tcp_server/apply':
        config.tcp_server.enabled = !!body.enabled;
        break;
      case '/api/v1/external_port/apply':
        Object.assign(config.external_port, {
          baud: body.baud_rate,
          swap_rx_tx: !!body.swap_rx_tx,
          output_to_telemetry: !!body.output_to_telemetry,
        });
        break;
      case '/api/v1/wifi/connect':
        config.wifi.sta.ssid = String(body.ssid || '');
        profiles = [
          { ssid: config.wifi.sta.ssid, password: '' },
          ...profiles.filter((p) => p.ssid !== config.wifi.sta.ssid),
        ].slice(0, 4);
        break;
      case '/api/v1/wifi/profiles':
        profiles = (body.profiles || []).map((p) => ({
          ssid: p.ssid,
          password: '',
        }));
        break;
      case '/api/v1/config/advanced':
        for (const [key, value] of Object.entries(body.data || {})) {
          if (key.startsWith('advanced.')) advanced[key.slice(9)] = value;
        }
        break;
      case '/api/v1/system/reset_config':
      case '/api/v1/system/reset_config_all':
        reset();
        return success();
      case '/api/v1/system/reboot':
        boot();
        return success();
      case '/api/v1/system/reset_rtk':
        stopCorrections();
        break;
      default:
        return error(501, 'Hardware operation unavailable in simulation');
    }
    paint();
    broadcast();
    return success();
  }
  window.NanoSimulator = { request, subscribe, status, broadcast };
  // Keep the simulated receiver state in the outer page across UI navigation.
  const receiver = $('receiver');
  window.addEventListener('message', (event) => {
    if (event.origin !== location.origin) return;
    if (
      event.source === $('model')?.contentWindow &&
      event.data?.channel === 'nano-model'
    ) {
      sendLeds();
      return;
    }
    if (
      event.source !== receiver.contentWindow ||
      event.data?.channel !== 'nano-sim'
    )
      return;
    const msg = event.data;
    if (msg.type === 'request') {
      const result = request(msg.method, msg.path, msg.body);
      // Never send stored secrets or live network credentials; this is a demo.
      event.source.postMessage(
        { channel: 'nano-sim', type: 'response', id: msg.id, result },
        location.origin,
      );
    } else if (msg.type === 'subscribe') {
      broadcast();
    }
  });
  subscribe((data) =>
    receiver.contentWindow?.postMessage(
      { channel: 'nano-sim', type: 'frame', data },
      location.origin,
    ),
  );
  $('environment').onchange = () => {
    clearTimers();
    const value = Number($('environment').value);
    correctionPhase = [2, 4, 5].includes(value) ? 'receiving' : 'idle';
    correctionSince = correctionPhase === 'receiving' ? Date.now() : 0;
    if (correctionPhase === 'receiving' && config.rtcm.source === 0) bt = true;
    setFix(value);
  };
  $('bt').onchange = () => {
    bt = $('bt').checked;
    if (!bt && config.rtcm.source === 0) stopCorrections();
    paint();
    broadcast();
  };
  $('power').onclick = () => {
    stopCorrections();
    if (power) {
      power = false;
      booting = false;
      paint();
    } else {
      boot();
      timers.push(
        setTimeout(() => ($('receiver').src = 'receiver.html'), 1400),
      );
    }
  };
  $('acquire').onclick = connectCorrections;
  $('view').onchange = () => {
    const view = $('view').value;
    $('model').hidden = view !== '3d';
    $('photo').hidden = view === '3d';
    $('product').classList.toggle('full', view === 'full');
    $('product-image').src = view === 'full' ? 'full.png' : 'nano.png';
  };
  paint();
  setInterval(broadcast, 1000);
})();
