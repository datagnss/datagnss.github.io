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

/* system.js */
(function () {
    'use strict';

    const byId = (id) => document.getElementById(id);
    const text = (id, value) => { const element = byId(id); if (element) element.textContent = value ?? '-'; };

    function showStatus(message, success) {
        const element = byId('system-status');
        if (!element) return;
        element.textContent = message;
        element.className = 'status ' + (success ? 'success' : 'error');
        element.style.display = message ? 'block' : 'none';
    }

    function render(data) {
        const device = data.device || {};
        const model = byId('device-model-static');
        if (model) {
            model.textContent = device.model || '-';
            if (device.partno) {
                const part = document.createElement('span');
                part.className = 'model-partno';
                part.textContent = ' (P/N: ' + device.partno + ')';
                model.appendChild(part);
            }
        }
        text('device-id-static', (device.id || '-').toUpperCase());
        text('fw-ver-static', device.firmware || '-');
        text('gnss-version', device.gnss_version || '-');

        const wifi = data.network?.wifi;
        text('wifi-ip', wifi?.connected ? (wifi.ip || '-') : '-');
    }

    async function loadSystemInfo() {
        try { render(await window.UiCore.requestJson('/api/v1/system/status')); }
        catch (error) { showStatus('Failed to load system information: ' + error.message, false); }
    }

    async function resetConfig() {
        if (!confirm('Are you sure you want to reset all configuration to defaults? The device will restart.')) return;
        try {
            const response = await fetch('/api/v1/system/reset_config', { method: 'POST' });
            if (!response.ok) throw new Error('HTTP ' + response.status);
            showStatus('Configuration reset successful. Device will restart...', true);
            setTimeout(() => window.location.reload(), 5000);
        } catch (error) { showStatus('Failed to reset configuration: ' + error.message, false); }
    }

    async function rebootSystem() {
        if (!confirm('Are you sure you want to reboot the system?')) return;
        try { await fetch('/api/v1/system/reboot', { method: 'POST' }); } catch (_) {}
        showStatus('Device is restarting...', true);
        setTimeout(() => window.location.reload(), 5000);
    }

    document.addEventListener('DOMContentLoaded', () => {
        byId('reset-config')?.addEventListener('click', resetConfig);
        byId('reboot-system')?.addEventListener('click', rebootSystem);
        loadSystemInfo();
    }, { once: true });
})();
;
