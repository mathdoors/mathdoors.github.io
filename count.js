// Count one visible top-level document, without an identifier, cookie or raw URL.
(() => {
  'use strict';
  const game = location.origin === 'https://mathdoors.github.io';
  if ((!game && location.origin !== 'https://mathsimple.pages.dev') ||
      window.top !== window || navigator.globalPrivacyControl || navigator.doNotTrack === '1' ||
      window.__mathLoadCounted) return;
  window.__mathLoadCounted = true;
  const page = game ? (location.pathname === '/index1.html' ? 'original' : 'home') :
    (location.pathname.startsWith('/worksheets/') ? 'directory' : 'home');
  const p = new URLSearchParams(location.search);
  const src = p.get('utm_source'), campaign = p.get('utm_campaign'), item = p.get('utm_content');
  const qa = p.get('counter_test') === '1' || src === 'setup_check' ||
    p.get('utm_medium') === 'qa' || campaign === 'ga4_check';
  let source = 'unknown', tag = '-';
  if (document.referrer) {
    source = 'other';
    try {
      const host = new URL(document.referrer).hostname;
      const known = {'facebook.com':'facebook','fb.com':'facebook','youtube.com':'youtube',
        'youtu.be':'youtube','tiktok.com':'tiktok','google.com':'google','google.ca':'google',
        'bing.com':'bing','duckduckgo.com':'duckduckgo','mathdoors.github.io':'mathdoors',
        'mathsimple.pages.dev':'mathsimple'};
      for (const [domain,label] of Object.entries(known)) {
        if (host === domain || host.endsWith('.' + domain)) { source = label; break; }
      }
    } catch {}
  }
  if (['facebook','youtube','tiktok'].includes(src) && p.get('utm_medium') === 'organic_social' &&
     ((campaign === 'project_profiles' && item === 'profile') ||
      (campaign === 'timmy_g6_9' && /^e(?:0[1-9]|[1-9][0-9]|1[0-4][0-9]|15[0-5])$/.test(item)))) {
    source = src;
    tag = item;
  }
  function countVisible() {
    if (document.visibilityState !== 'visible' || document.prerendering) return;
    document.removeEventListener('visibilitychange',countVisible);
    document.removeEventListener('prerenderingchange',countVisible);
    fetch('https://math-site-counts.mathdoorsca.workers.dev/v1/load',{
      method:'POST',mode:'cors',credentials:'omit',referrerPolicy:'no-referrer',
      keepalive:true,redirect:'error',body:[source,tag,page,qa ? '1' : '0'].join('|')
    }).catch(() => {});
  }
  document.addEventListener('visibilitychange',countVisible);
  document.addEventListener('prerenderingchange',countVisible);
  countVisible();
})();
