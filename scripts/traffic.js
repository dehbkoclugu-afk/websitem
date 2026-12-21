// Inline on the three store pages so analytics never blocks navigation.
(function () {
  try {
    if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
    var app = location.pathname.split('/')[1];
    if (!/^(852hz|buddy|lumi)$/.test(app)) return;
    var q = new URLSearchParams(location.search);
    var ua = navigator.userAgent || '';
    if (/bot\b|crawler|spider|preview|facebookexternalhit|slurp/i.test(ua)) return;
    var device = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
      ? 'ios' : /Android/i.test(ua) ? 'android' : 'desktop';
    var route = app === '852hz' && (device === 'desktop' || q.has('stay')) ? 'web'
      : device === 'ios' && app !== 'buddy' ? 'apple' : 'play';
    var host = '';
    try { host = new URL(document.referrer).hostname.toLowerCase(); } catch (_) {}
    var utm = (q.get('utm_source') || '').trim().toLowerCase().replace(/^www\./,'');
    var labels = {ig:'instagram', insta:'instagram', fb:'facebook', yt:'youtube', tt:'tiktok',
      tw:'x', twitter:'x', wa:'whatsapp', tg:'telegram', googleads:'google_ads',
      adwords:'google_ads', 'google-ads':'google_ads', mail:'email', 'e-mail':'email',
      ceystudios:'cey', 'qr-code':'qr', 'instagram_bio':'instagram', 'tiktok_bio':'tiktok'};
    var known = 'instagram facebook meta tiktok google google_ads youtube bing x reddit pinterest linkedin snapchat threads whatsapp telegram discord chatgpt email qr cey yandex duckduckgo linktree apple gemini perplexity claude bio newsletter test'.split(' ');
    function classify(value) {
      if (!value) return '';
      if (known.indexOf(value) >= 0) return value;
      if (Object.prototype.hasOwnProperty.call(labels,value)) return labels[value];
      var sites = {'instagram.com':'instagram','facebook.com':'facebook','fb.com':'facebook',
        'tiktok.com':'tiktok','youtube.com':'youtube','youtu.be':'youtube','t.co':'x',
        'twitter.com':'x','x.com':'x','linkedin.com':'linkedin','lnkd.in':'linkedin',
        'reddit.com':'reddit','pinterest.com':'pinterest','pin.it':'pinterest',
        'threads.net':'threads','threads.com':'threads','bing.com':'bing','yandex.ru':'yandex',
        'yandex.com.tr':'yandex','yandex.com':'yandex','duckduckgo.com':'duckduckgo',
        't.me':'telegram','telegram.org':'telegram','whatsapp.com':'whatsapp','wa.me':'whatsapp',
        'linktr.ee':'linktree','ceystudios.com.tr':'cey','chatgpt.com':'chatgpt',
        'chat.openai.com':'chatgpt','claude.ai':'claude','perplexity.ai':'perplexity',
        'gemini.google.com':'gemini','com.google.android.googlequicksearchbox':'google',
        'com.instagram.android':'instagram','com.facebook.katana':'facebook','com.zhiliaoapp.musically':'tiktok'};
      var key = Object.keys(sites).find(function(k){return value === k || value.endsWith('.'+k);});
      if (key) return sites[key];
      if (/(^|\.)google\.(com|[a-z]{2,3}|com?\.[a-z]{2})$/.test(value)) return 'google';
      return '';
    }
    var source = classify(utm);
    if (!source && (q.has('gclid') || q.has('gbraid') || q.has('wbraid'))) source = 'google_ads';
    if (source === 'google' && /^(cpc|ppc|paid|paid_search)$/i.test(q.get('utm_medium'))) source='google_ads';
    if (!source && q.has('ttclid')) source = 'tiktok';
    if (!source) source = classify(host);
    if (!source && /Instagram/i.test(ua)) source='instagram';
    if (!source && /FBAN|FBAV/i.test(ua)) source='facebook';
    if (!source && /TikTok|musical_ly/i.test(ua)) source='tiktok';
    if (!source && q.has('fbclid')) source='meta';
    if (!source) source = host || utm ? 'other' : 'direct';
    // A date per app, no user ID. Only the first visit gets daily attribution.
    var first = 'unknown';
    if (source !== 'test') {
      try {
        var day = new Date(Date.now()+10800000).toISOString().slice(0,10);
        var key = 'cey.day.' + app;
        var seen = localStorage.getItem(key) === day;
        if (!seen) localStorage.setItem(key,day);
        first = seen ? 'no' : 'yes';
      } catch (_) {}
    }
    var root = 'projects/cey-studios-traffic/databases/(default)/documents';
    var id = Array.from(crypto.getRandomValues(new Uint8Array(16)),function(n){return n.toString(16).padStart(2,'0');}).join('');
    var fields = {app:{stringValue:app},source:{stringValue:source},device:{stringValue:device},
      route:{stringValue:route},first:{stringValue:first}};
    var body = JSON.stringify({writes:[{update:{name:root+'/visits/'+id,fields:fields},
      updateTransforms:[{fieldPath:'at',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]});
    fetch('https://firestore.googleapis.com/v1/'+root+':commit',{
      method:'POST', body:body, keepalive:true, credentials:'omit', referrerPolicy:'no-referrer'
    }).catch(function(){});
  } catch (_) {}
})();
