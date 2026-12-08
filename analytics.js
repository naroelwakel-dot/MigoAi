/* Migo product analytics — Amplitude + Mixpanel fan-out.
   One shared entry point: window.migoTrack(eventName, props).
   Everything is defensive: any failure here must never break the store,
   so all sends are wrapped in try/catch.
   Keys are public client-side identifiers (they ship in page source).
   Mixpanel is sent directly to the ingestion API (no external library):
   the library CDN is on common blocklists, while the API endpoint is not. */
(function () {
    'use strict';

    var AMPLITUDE_API_KEY = '396b0c9792fa9e3aa059347bc92a46b8';
    var MIXPANEL_TOKEN = '0d0a3422a18dda9fea5754791dab3bce';

    var ampReady = false;

    /* ---- Amplitude (Browser SDK 2, official CDN snippet) ---- */
    try {
        if (AMPLITUDE_API_KEY) {
            var a = document.createElement('script');
            a.src = 'https://cdn.amplitude.com/script/' + AMPLITUDE_API_KEY + '.js';
            a.async = true;
            a.onload = function () {
                try {
                    window.amplitude.init(AMPLITUDE_API_KEY, {
                        autocapture: { elementInteractions: false }
                    });
                    ampReady = true;
                } catch (e) {}
            };
            document.head.appendChild(a);
        }
    } catch (e) {}

    /* ---- Mixpanel (direct ingestion, no library) ---- */
    function mpDistinctId() {
        try {
            var k = 'migo_mp_distinct_id';
            var v = localStorage.getItem(k);
            if (!v) {
                v = 'anon-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
                localStorage.setItem(k, v);
            }
            return v;
        } catch (e) {
            return 'anon-unknown';
        }
    }

    function mpSend(name, props) {
        try {
            if (!MIXPANEL_TOKEN) return;
            var p = {};
            for (var key in (props || {})) { if (Object.prototype.hasOwnProperty.call(props, key)) p[key] = props[key]; }
            p.token = MIXPANEL_TOKEN;
            p.distinct_id = mpDistinctId();
            p.time = Math.floor(Date.now() / 1000);
            p.$current_url = location.href;
            p.$referrer = document.referrer || '';
            p.$screen_width = window.screen ? window.screen.width : 0;
            p.$screen_height = window.screen ? window.screen.height : 0;
            var payload = [{ event: name, properties: p }];
            var b64 = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
            var url = 'https://api.mixpanel.com/track?ip=1';
            var body = 'data=' + encodeURIComponent(b64);
            if (navigator.sendBeacon) {
                navigator.sendBeacon(url, new Blob([body], { type: 'application/x-www-form-urlencoded' }));
            } else {
                fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body, keepalive: true }).catch(function () {});
            }
        } catch (e) {}
    }

    /* ---- Unified tracker ---- */
    window.migoTrack = function (name, props) {
        try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, props || {})); } catch (e) {}
        try { if (ampReady && window.amplitude) window.amplitude.track(name, props || {}); } catch (e) {}
        mpSend(name, props || {});
    };

    /* ---- Page view (every page that loads this file) ---- */
    function pageView() {
        window.migoTrack('page_view', {
            page_path: location.pathname,
            page_title: document.title || ''
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pageView);
    else pageView();
})();
