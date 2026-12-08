/* Migo product analytics — Amplitude + Mixpanel fan-out.
   One shared entry point: window.migoTrack(eventName, props).
   Both SDKs are loaded lazily and defensively: any failure here must
   never break the store, so everything is wrapped in try/catch and the
   tracker no-ops until a network is initialised.
   Keys are public client-side identifiers (they ship in page source). */
(function () {
    'use strict';

    var AMPLITUDE_API_KEY = '396b0c9792fa9e3aa059347bc92a46b8';
    var MIXPANEL_TOKEN = '0d0a3422a18dda9fea5754791dab3bce';

    var ampReady = false;
    var mpReady = false;

    /* ---- Amplitude (Browser SDK 2, official CDN snippet) ---- */
    try {
        if (AMPLITUDE_API_KEY && AMPLITUDE_API_KEY.indexOf('__') !== 0) {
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

    /* ---- Mixpanel (official JS snippet) ---- */
    try {
        if (MIXPANEL_TOKEN && MIXPANEL_TOKEN.indexOf('__') !== 0) {
            (function (f, b) {
                if (!b.__SV) {
                    var e, g, i, h;
                    window.mixpanel = b;
                    b._i = [];
                    b.init = function (e, d, c) {
                        function g(a, d) {
                            var b = d.split('.');
                            2 == b.length && (a = a[b[0]], d = b[1]);
                            a[d] = function () { a.push([d].concat(Array.prototype.slice.call(arguments, 0))); };
                        }
                        var a = b;
                        'undefined' !== typeof c ? a = b[c] = [] : c = 'mixpanel';
                        a.people = a.people || [];
                        a.toString = function (a) { var d = 'mixpanel'; 'mixpanel' !== c && (d += '.' + c); a || (d += ' (stub)'); return d; };
                        a.people.toString = function () { return a.toString(1) + '.people (stub)'; };
                        i = 'disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_senders people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove'.split(' ');
                        for (h = 0; h < i.length; h++) g(a, i[h]);
                        b._i.push([e, d, c]);
                    };
                    b.__loader = true;
                    var s = f.createElement('script');
                    s.type = 'text/javascript';
                    s.async = true;
                    s.src = 'https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js';
                    var r = f.getElementsByTagName('script')[0];
                    r.parentNode.insertBefore(s, r);
                }
            })(document, window.mixpanel || []);
            window.mixpanel.init(MIXPANEL_TOKEN, { track_pageview: false, persistence: 'localStorage' });
            mpReady = true;
        }
    } catch (e) {}

    /* ---- Unified tracker ---- */
    window.migoTrack = function (name, props) {
        try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, props || {})); } catch (e) {}
        try { if (ampReady && window.amplitude) window.amplitude.track(name, props || {}); } catch (e) {}
        try { if (mpReady && window.mixpanel) window.mixpanel.track(name, props || {}); } catch (e) {}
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
