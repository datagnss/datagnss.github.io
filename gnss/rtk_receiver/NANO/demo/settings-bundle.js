/* ui-core.js */
(function () {
    'use strict';

    const pageRoutes = {
        'page-home': 'receiver.html',
        'page-gnss': 'gnss.html',
        'page-settings': 'settings.html',
        'page-system': 'system.html'
    };

    function pageUrl(pageId, sectionId) {
        const route = pageRoutes[pageId] || 'receiver.html';
        return sectionId ? route + '#' + encodeURIComponent(sectionId) : route;
    }

    const ntripClientSection = 'ntrip-client-section';
    const shortcutInputEvents = ['click', 'pointerdown', 'touchstart', 'wheel', 'keydown'];
    const ntripShortcutInstruction = 'Select NTRIP Client under Source to open its settings.';
    let ntripShortcutPending = false;
    let ntripShortcutTimer;
    let ntripShortcutHint;
    let ntripShortcutTimedOut = false;

    function hashSectionId() {
        try {
            return decodeURIComponent(window.location.hash.slice(1));
        } catch (_) {
            return '';
        }
    }

    function highlightSection(section) {
        if (!section) return;
        section.scrollIntoView({ block: 'start' });
        section.classList.add('section-highlight');
        setTimeout(() => section.classList.remove('section-highlight'), 2000);
    }

    function cancelNtripShortcut() {
        ntripShortcutPending = false;
        clearTimeout(ntripShortcutTimer);
        for (const event of shortcutInputEvents) {
            document.removeEventListener(event, cancelNtripShortcut, true);
        }
    }

    function dismissNtripShortcutHint() {
        document.getElementById('rtcm-source')?.removeEventListener('change', dismissHintForSelectedClient);
        ntripShortcutHint?.remove();
        ntripShortcutHint = null;
        ntripShortcutTimedOut = false;
    }

    function dismissHintForSelectedClient(event) {
        if (event.currentTarget.value === '2') dismissNtripShortcutHint();
    }

    function showNtripShortcut(clientSelected, message = '', timedOut = false) {
        if (!ntripShortcutPending) return;
        cancelNtripShortcut();
        if (hashSectionId() !== ntripClientSection) return;
        const client = document.getElementById(ntripClientSection);
        const target = clientSelected && client?.getClientRects().length
            ? client : document.getElementById('rtcm-source-section');
        if (!target) return;
        if (target !== client) {
            const hint = document.createElement('p');
            hint.id = 'ntrip-shortcut-hint';
            hint.setAttribute('role', 'status');
            hint.textContent = message + ntripShortcutInstruction;
            target.querySelector('.section-content')?.prepend(hint);
            ntripShortcutHint = hint;
            ntripShortcutTimedOut = timedOut;
            document.getElementById('rtcm-source')?.addEventListener('change', dismissHintForSelectedClient);
        }
        const header = document.querySelector('.sticky-header-container');
        if (header) {
            target.style.scrollMarginTop = Math.ceil(header.getBoundingClientRect().height) + 8 + 'px';
        }
        highlightSection(target);
    }

    function finishNtripShortcut(clientSelected, configFailed) {
        const error = 'Configuration could not be loaded. ';
        if (ntripShortcutTimedOut) {
            if (configFailed) {
                ntripShortcutHint.textContent = error + ntripShortcutInstruction;
                ntripShortcutTimedOut = false;
            } else {
                dismissNtripShortcutHint();
            }
            return;
        }
        if (!ntripShortcutPending) return;
        clearTimeout(ntripShortcutTimer);
        requestAnimationFrame(() => showNtripShortcut(clientSelected, configFailed ? error : ''));
    }

    function initNavigation() {
        const currentPage = document.body.dataset.page || 'home';
        document.querySelectorAll('[data-page-link]').forEach((link) => {
            link.classList.toggle('active', link.dataset.pageLink === currentPage);
        });

        document.querySelectorAll('.config-summary-link').forEach((card) => {
            const target = pageUrl(card.dataset.navPage, card.dataset.navSection);
            const navigate = () => { window.location.href = target; };
            card.addEventListener('click', navigate);
            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    navigate();
                }
            });
        });

        const rtcmLink = document.getElementById('rtcm-source-status-link');
        if (rtcmLink) rtcmLink.addEventListener('click', () => { window.location.href = 'gnss.html#rtcm-source-section'; });
        const tcpLink = document.getElementById('tcp-server-status-link');
        if (tcpLink) tcpLink.addEventListener('click', () => { window.location.href = 'settings.html#tcp-server-section'; });

        const sectionId = hashSectionId();
        if (currentPage === 'gnss' && sectionId === ntripClientSection) {
            ntripShortcutPending = true;
            ntripShortcutTimer = setTimeout(() => {
                showNtripShortcut(false, 'Configuration is still loading. ', true);
            }, 8000);
            for (const event of shortcutInputEvents) {
                document.addEventListener(event, cancelNtripShortcut, { capture: true, passive: true });
            }
        } else if (sectionId) {
            requestAnimationFrame(() => highlightSection(document.getElementById(sectionId)));
        }
    }

    function initPasswordToggles() {
        document.querySelectorAll('.password-wrapper').forEach((wrapper) => {
            const input = wrapper.querySelector('input');
            const toggle = wrapper.querySelector('.password-toggle');
            if (!input || !toggle || toggle.dataset.bound === 'true') return;
            toggle.dataset.bound = 'true';
            const reveal = (event) => { event.preventDefault(); input.type = 'text'; };
            const conceal = () => { input.type = 'password'; };
            toggle.addEventListener('mousedown', reveal);
            toggle.addEventListener('touchstart', reveal, { passive: false });
            ['mouseup', 'mouseleave', 'touchend', 'touchcancel'].forEach((name) => toggle.addEventListener(name, conceal));
            toggle.addEventListener('click', (event) => { event.preventDefault(); input.focus(); });
        });
    }

    function initHelpModal() {
        const modal = document.getElementById('global-help-modal');
        const title = document.getElementById('global-help-modal-title');
        const body = document.getElementById('global-help-modal-body');
        const content = modal ? modal.querySelector('.help-modal-content') : null;
        if (!modal || !title || !body || !content) return;

        const getFocusableElements = () => {
            const selectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]';
            return Array.from(modal.querySelectorAll(selectors))
                .filter((el) => el.tabIndex !== -1 && !el.hasAttribute('disabled') && el.offsetParent !== null);
        };
        const handleFocusTrap = (event) => {
            if (event.key !== 'Tab' || !modal.classList.contains('active')) return;
            const focusable = getFocusableElements();
            if (focusable.length === 0) {
                event.preventDefault();
                content.focus();
                return;
            }
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey) {
                if (document.activeElement === first) { event.preventDefault(); last.focus(); }
            } else if (document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };

        const fetchWithTimeout = (url, timeout) => {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), timeout);
            return fetch(url, { cache: 'no-store', signal: controller.signal }).finally(() => clearTimeout(timer));
        };

        let previousFocus = null;
        const close = () => {
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            if (previousFocus) previousFocus.focus();
            previousFocus = null;
        };
        const open = async (button) => {
            previousFocus = document.activeElement;
            const text = button.dataset.helpText || '';
            const remote = button.dataset.helpRemote;
            const src = button.dataset.helpSrc;
            title.textContent = button.dataset.helpTitle || 'Information';
            body.textContent = text;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            (modal.querySelector('.help-modal-close') || content).focus();
            if (!remote && !src) return;

            const attempts = [];
            if (remote) attempts.push({ url: remote, timeout: 2500 });
            if (src) attempts.push({ url: src, timeout: 2000 });
            body.innerHTML = '<p>Loading...</p>';
            for (const attempt of attempts) {
                try {
                    const response = await fetchWithTimeout(attempt.url, attempt.timeout);
                    if (!response.ok) throw new Error('HTTP ' + response.status);
                    body.innerHTML = await response.text();
                    return;
                } catch (_) { /* try the next source */ }
            }
            body.textContent = text || 'Help content is temporarily unavailable.';
        };
        document.querySelectorAll('.help-icon').forEach((button) => button.addEventListener('click', () => open(button)));
        modal.querySelectorAll('[data-help-close]').forEach((element) => element.addEventListener('click', close));
        modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && modal.classList.contains('active')) close();
            handleFocusTrap(event);
        });
    }

    window.UiCore = {
        pageUrl,
        finishNtripShortcut,
        requestJson: async function (url, options) {
            const response = await fetch(url, options);
            const contentType = response.headers.get('content-type') || '';
            if (!response.ok) {
                let message = 'HTTP ' + response.status;
                if (contentType.includes('json')) {
                    try { message = (await response.json()).error || message; } catch (_) { /* body wasn't the expected shape */ }
                }
                throw new Error(message);
            }
            return contentType.includes('json') ? response.json() : response.text();
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        initNavigation();
        initPasswordToggles();
        initHelpModal();
    }, { once: true });
})();
;

/* settings.js */
(function () {
    'use strict';

    const byId = (id) => document.getElementById(id);
    const status = (id, message, ok) => {
        const element = byId(id);
        if (!element) return;
        element.textContent = message;
        element.style.color = ok === true ? '#2ecc71' : ok === false ? '#e74c3c' : '#666';
        if (element.classList.contains('status')) element.style.display = message ? 'block' : 'none';
    };
    const setBusy = (button, busy, label) => {
        if (!button) return;
        button.disabled = busy;
        const spinner = button.querySelector('.spinner'); if (spinner) spinner.style.display = busy ? '' : 'none';
        const text = button.querySelector('.button-text'); if (text) text.textContent = label;
    };

    const request = window.UiCore.requestJson;
    const externalPortFields = ['external-baud', 'swap-external-port-rx-tx', 'output-to-telemetry-radio'];

    async function loadConfig() {
        const response = await request('/api/v1/config');
        const config = response.data || {};
        const ssid = config.wifi?.sta?.ssid || '';
        const select = byId('sta-ssid');
        if (ssid && !Array.from(select.options).some((option) => option.value === ssid)) select.add(new Option(ssid, ssid, true, true));
        else select.value = ssid;
        const external = config.external_port || {};
        byId('external-baud').value = String(external.baud || 230400);
        byId('swap-external-port-rx-tx').checked = !!external.swap_rx_tx;
        byId('output-to-telemetry-radio').checked = !!external.output_to_telemetry;
        byId('radio-detection-options').hidden = external.radio_detection_supported !== true;
        byId('gnss-data-serial2-output-enabled').checked = external.gnss_output !== false;
        byId('tcp-server-enabled').checked = !!config.tcp_server?.enabled;
        if (config.hardware?.is_nano_v35d) {
            byId('external-baud').value = '115200';
            byId('external-baud').disabled = true;
            byId('swap-external-port-rx-tx').checked = false;
            byId('swap-external-port-rx-tx').disabled = true;
        }
    }

    async function loadProfiles() {
        const data = await request('/api/v1/wifi/profiles');
        for (let index = 0; index < 4; index++) {
            const profile = data.profiles?.[index] || {};
            byId('wifi-profile-ssid-' + index).value = profile.ssid || '';
            byId('wifi-profile-pass-' + index).value = profile.password || '';
        }
    }

    async function scanWifi() {
        const button = byId('scan-wifi'); setBusy(button, true, 'Scanning...');
        try {
            let networks = null;
            for (let attempt = 0; attempt < 12; attempt++) {
                const response = await fetch('/api/v1/wifi/scan');
                if (response.status === 202) { await new Promise((resolve) => setTimeout(resolve, 600)); continue; }
                if (!response.ok) throw new Error('HTTP ' + response.status);
                networks = await response.json(); break;
            }
            if (!networks) throw new Error('Scan timed out');
            const select = byId('sta-ssid');
            select.replaceChildren(new Option('Select or type network name...', ''));
            networks.filter((network) => network.rssi >= -65).sort((a, b) => b.rssi - a.rssi)
                .forEach((network) => select.add(new Option(`${network.ssid} (${network.rssi} dBm)`, network.ssid)));
            select.add(new Option('Enter network manually...', 'custom'));
        } catch (error) { status('settings-status', 'WiFi scan failed: ' + error.message, false); }
        finally { setBusy(button, false, 'Scan'); }
    }

    async function applyWifi() {
        const select = byId('sta-ssid');
        const manual = byId('sta-ssid-input');
        const ssid = select.value === 'custom' ? manual.value.trim() : select.value;
        const password = byId('sta-password').value;
        if (!ssid || !password) { status('wifi-connect-status', 'Enter a network and password.', false); return; }
        const button = byId('apply-wifi'); setBusy(button, true, 'Connecting...');
        status('wifi-connect-status', 'Connecting to WiFi network...', null);
        try {
            await request('/api/v1/wifi/connect', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ssid, password}) });
            for (let attempt = 0; attempt < 45; attempt++) {
                await new Promise((resolve) => setTimeout(resolve, 1000));
                const current = await request('/api/v1/system/status');
                const wifi = current.network?.wifi || {};
                if (wifi.connected && wifi.ssid === ssid && wifi.ip && wifi.ip !== '0.0.0.0') {
                    status('wifi-connect-status', `Connected to ${wifi.ssid} — IP: ${wifi.ip}`, true);
                    await loadProfiles(); return;
                }
            }
            throw new Error('Connection timed out');
        } catch (error) { status('wifi-connect-status', error.message, false); }
        finally { setBusy(button, false, 'Apply'); }
    }

    async function saveProfiles() {
        const button = byId('apply-wifi-profiles'); setBusy(button, true, 'Saving...');
        const profiles = Array.from({length: 4}, (_, index) => ({
            ssid: byId('wifi-profile-ssid-' + index).value.trim(),
            password: byId('wifi-profile-pass-' + index).value
        }));
        try {
            await request('/api/v1/wifi/profiles', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({profiles}) });
            status('wifi-profiles-status', 'Saved', true);
        } catch (error) { status('wifi-profiles-status', 'Save failed: ' + error.message, false); }
        finally { setBusy(button, false, 'Save Profiles'); }
    }

    async function applyExternalPort() {
        const button = byId('apply-external-port'); setBusy(button, true, 'Applying...');
        byId('detect-radio').disabled = true;
        const body = {
            baud_rate: Number(byId('external-baud').value) || 57600,
            swap_rx_tx: byId('swap-external-port-rx-tx').checked,
            output_to_telemetry: byId('output-to-telemetry-radio').checked
        };
        try {
            await request('/api/v1/external_port/apply', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) });
            status('external-port-apply-status', `External port configured: ${body.baud_rate} bps`, true);
            button.style.display = 'none';
        } catch (error) { status('external-port-apply-status', error.message, false); }
        finally {
            byId('detect-radio').disabled = false;
            setBusy(button, false, 'Apply');
        }
    }

    async function detectRadio() {
        const button = byId('detect-radio');
        const controls = ['auto-configure-radio', 'apply-external-port', ...externalPortFields].map(byId);
        setBusy(button, true, 'Detecting...');
        controls.forEach((control) => { control.disabled = true; });
        status('external-port-apply-status', 'Detecting DATAGNSS radio. External Port data is paused.', null);
        try {
            const result = await request('/api/v1/external_port/detect_radio', {method: 'POST'});
            byId('external-baud').value = String(result.baud_rate);
            byId('swap-external-port-rx-tx').checked = result.swap_rx_tx;
            byId('output-to-telemetry-radio').checked = result.optimized_for_telemetry_radio;
            byId('apply-external-port').style.display = 'none';
            const wiring = result.swap_rx_tx ? 'RX/TX swapped' : 'RX/TX normal';
            const savedSpeed = result.radio_saved_baud_rate === result.baud_rate ? '' :
                ` Radio has ${result.radio_saved_baud_rate} bps saved for its next restart.`;
            status('external-port-apply-status',
                `Radio ${result.uid} detected. External Port saved at ${result.baud_rate} bps, ${wiring}.${savedSpeed}`, true);
        } catch (error) {
            status('external-port-apply-status', error.message, false);
        } finally {
            controls.forEach((control) => { control.disabled = false; });
            setBusy(button, false, 'Detect');
        }
    }

    async function applyTcpServer() {
        const button = byId('apply-tcp-server'); setBusy(button, true, 'Applying...');
        const enabled = byId('tcp-server-enabled').checked;
        try {
            await request('/api/v1/tcp_server/apply', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({enabled}) });
            status('tcp-server-apply-status', enabled ? 'TCP server started successfully' : 'TCP server stopped successfully', true);
            button.style.display = 'none';
        } catch (error) { status('tcp-server-apply-status', error.message, false); }
        finally { setBusy(button, false, 'Apply'); }
    }

    document.addEventListener('DOMContentLoaded', async () => {
        const select = byId('sta-ssid');
        select.addEventListener('change', () => {
            const manual = byId('sta-ssid-input');
            manual.style.display = select.value === 'custom' ? '' : 'none';
            if (select.value === 'custom') manual.focus();
        });
        byId('scan-wifi').addEventListener('click', scanWifi);
        byId('apply-wifi').addEventListener('click', applyWifi);
        byId('apply-wifi-profiles').addEventListener('click', saveProfiles);
        externalPortFields.forEach((id) => byId(id).addEventListener('change', () => { byId('apply-external-port').style.display = ''; }));
        byId('apply-external-port').addEventListener('click', applyExternalPort);
        byId('auto-configure-radio').addEventListener('change', (event) => {
            byId('radio-detect-controls').hidden = !event.target.checked;
        });
        byId('detect-radio').addEventListener('click', detectRadio);
        byId('tcp-server-enabled').addEventListener('change', () => { byId('apply-tcp-server').style.display = ''; });
        byId('apply-tcp-server').addEventListener('click', applyTcpServer);
        try { await Promise.all([loadConfig(), loadProfiles()]); }
        catch (error) { status('settings-status', 'Failed to load settings: ' + error.message, false); }
    }, { once: true });
})();
;
