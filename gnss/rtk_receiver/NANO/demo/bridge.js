/* Transport adapter for the generated firmware UI. All receiver traffic is
 * dispatched locally to the simulator in the enclosing page. */
(() => {
  const origin = location.origin;
  const nativeFetch = window.fetch.bind(window);
  const pending = new Map();
  const listeners = new Set();
  const helpFiles = new Set([
    'external-port.html',
    'gnss-mode.html',
    'gnss-status.html',
    'message-config.html',
    'ntrip-client.html',
    'ntrip-server.html',
    'output-rates.html',
    'rtk-correction-source.html',
  ]);
  let nextId = 0;

  window.addEventListener('message', (event) => {
    if (
      event.source !== parent ||
      event.origin !== origin ||
      event.data?.channel !== 'nano-sim'
    )
      return;
    const msg = event.data;
    if (msg.type === 'response') {
      const entry = pending.get(msg.id);
      if (entry) {
        clearTimeout(entry.timer);
        pending.delete(msg.id);
        entry.resolve(msg.result);
      }
    }
    if (msg.type === 'frame') {
      listeners.forEach((listener) => listener(msg.data));
    }
  });

  function decode(body) {
    try {
      // The demo needs only settings metadata. Do not send or retain
      // credential fields entered in the original firmware forms.
      return body
        ? JSON.parse(body, (key, value) =>
            /^(password|pass|auth|token)$/i.test(key) ? '' : value,
          )
        : {};
    } catch {
      return {};
    }
  }

  function request(method, path, body) {
    return new Promise((resolve) => {
      const id = ++nextId;
      const timer = setTimeout(() => {
        pending.delete(id);
        resolve({
          status: 503,
          body: { error: 'Simulator connection timed out' },
        });
      }, 5000);
      pending.set(id, { resolve, timer });
      parent.postMessage(
        { channel: 'nano-sim', type: 'request', id, method, path, body },
        origin,
      );
    });
  }

  function apiPath(value) {
    const url = new URL(value, location.href);
    return url.pathname.startsWith('/api/v1/') ? url.pathname : null;
  }

  function jsonResponse(result) {
    return new Response(JSON.stringify(result.body), {
      status: result.status,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  window.fetch = async (input, options = {}) => {
    const url = typeof input === 'string' ? input : input.url || String(input);
    const method = (options.method || input.method || 'GET').toUpperCase();
    const path = apiPath(url);
    if (path) {
      return jsonResponse(await request(method, path, decode(options.body)));
    }

    // The sole real fetch permitted by the UI is a bundled help fragment.
    const filename = url.replace(/^\//, '');
    if (method === 'GET' && helpFiles.has(filename)) {
      return nativeFetch(new URL(filename, location.href), {
        ...options,
        credentials: 'omit',
      });
    }
    return jsonResponse({
      status: 501,
      body: { error: 'Operation unavailable in the simulator' },
    });
  };

  class MockXHR extends EventTarget {
    constructor() {
      super();
      this.readyState = 0;
      this.status = 0;
      this.responseText = '';
      this.response = '';
      this.withCredentials = false;
      this.timeout = 0;
      this.upload = new EventTarget();
      this.aborted = false;
    }
    open(method, url) {
      this.method = method;
      this.url = url;
      this.readyState = 1;
      this.aborted = false;
    }
    setRequestHeader() {}
    getAllResponseHeaders() {
      return 'content-type: application/json\r\n';
    }
    getResponseHeader(name) {
      return name.toLowerCase() === 'content-type' ? 'application/json' : null;
    }
    send(body) {
      this.timer = setTimeout(async () => {
        const path = apiPath(this.url);
        const result = path
          ? await request(this.method, path, decode(body))
          : {
              status: 501,
              body: { error: 'Operation unavailable in the simulator' },
            };
        if (this.aborted) return;
        this.status = result.status;
        this.statusText = result.status === 200 ? 'OK' : 'Error';
        this.responseText = JSON.stringify(result.body);
        this.response =
          this.responseType === 'json' ? result.body : this.responseText;
        this.readyState = 4;
        this.onreadystatechange?.(new Event('readystatechange'));
        this.onload?.(new Event('load'));
        this.dispatchEvent(new Event('load'));
      }, 40);
    }
    abort() {
      clearTimeout(this.timer);
      this.aborted = true;
      this.onabort?.(new Event('abort'));
    }
  }
  window.XMLHttpRequest = MockXHR;

  class MockWebSocket extends EventTarget {
    static CONNECTING = 0;
    static OPEN = 1;
    static CLOSING = 2;
    static CLOSED = 3;

    constructor() {
      super();
      this.readyState = MockWebSocket.CONNECTING;
      this.timer = setTimeout(() => {
        this.readyState = MockWebSocket.OPEN;
        this.listener = (data) => {
          if (this.readyState === MockWebSocket.OPEN) {
            this.onmessage?.({ data: JSON.stringify(data) });
          }
        };
        listeners.add(this.listener);
        this.onopen?.(new Event('open'));
        parent.postMessage({ channel: 'nano-sim', type: 'subscribe' }, origin);
      }, 30);
    }
    send() {}
    close() {
      clearTimeout(this.timer);
      listeners.delete(this.listener);
      this.readyState = MockWebSocket.CLOSED;
      this.onclose?.(new Event('close'));
    }
  }
  window.WebSocket = MockWebSocket;

  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest('a');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      if (href.includes('update.html') || href.startsWith('/api/')) {
        event.preventDefault();
        alert(
          'Firmware updates and hardware downloads are unavailable in the simulator.',
        );
      }
    },
    true,
  );
})();
