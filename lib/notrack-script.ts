import { NOTRACK_COOKIE, NOTRACK_PARAM } from '@/lib/notrack';
import { OPT_OUT_KEY } from '@/lib/posthog';

// Synchronise the legacy browser flag before any measurement starts.
export const NOTRACK_SCRIPT = `(function () {
  try {
    var q = /[?&]${NOTRACK_PARAM}=(on|off)(?:&|$)/.exec(location.search);
    var on = q ? q[1] === 'on' : /(?:^|;\\s*)${NOTRACK_COOKIE}=1(?:;|$)/.test(document.cookie);
    if (on) localStorage.setItem('${OPT_OUT_KEY}', '1');
    else if (q) localStorage.removeItem('${OPT_OUT_KEY}');
  } catch (e) {}
})();`;
