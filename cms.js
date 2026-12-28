/* Talhari Gram Panchayat – public CMS content renderer. */
(() => {
  const DATA_URL = new URL('./cms-data.json', document.currentScript.src).href;
  const $ = (id) => document.getElementById(id);
  const safeUrl = (value) => {
    try { const u = new URL(value, location.href); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; }
    catch { return ''; }
  };
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  function renderNotices(items) {
    const host = $('cmsNoticeList'); if (!host) return;
    host.replaceChildren();
    if (!items.length) { host.append(make('p', '', 'सध्या नवीन ग्रामपंचायत सूचना उपलब्ध नाहीत.')); return; }
    items.filter(x => x && x.published !== false).sort((a,b) => (b.date || '').localeCompare(a.date || '')).forEach(item => {
      const li = make('li');
      const title = make('strong', '', `${item.pinned ? '📌 ' : '📢 '}${item.title || 'सूचना'}`);
      li.append(title);
      if (item.date) li.append(make('small', '', ` — ${item.date}`));
      if (item.body) li.append(make('p', '', item.body));
      const href = safeUrl(item.url || '');
      if (href) { const a = make('a', '', item.linkText || 'संबंधित कागदपत्र / अधिक माहिती'); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; li.append(a); }
      host.append(li);
    });
  }
  function youtubeEmbed(url) {
    try { const u = new URL(url); if (u.hostname.includes('youtu.be')) return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`; if (u.hostname.includes('youtube.com')) { const id = u.searchParams.get('v') || u.pathname.split('/').filter(Boolean).pop(); if (id && !['watch','playlist'].includes(id)) return `https://www.youtube-nocookie.com/embed/${id}`; } } catch {} return '';
  }
  function renderMedia(items) {
    const photos = $('photoGalleryTrack'), videos = $('videoGalleryGrid'); if (!photos || !videos) return;
    const cmsPhotos = make('div', 'cms-gallery-items'); const cmsVideos = make('div', 'cms-gallery-items');
    items.filter(x => x && x.published !== false).forEach(item => {
      const card = make('article', 'gallery-card'); const box = make('div', 'gallery-media-box');
      if (item.type === 'video') {
        const embed = youtubeEmbed(item.url || '');
        if (embed) { const frame = make('iframe'); frame.src = embed; frame.title = item.title || 'गावाचा व्हिडिओ'; frame.loading = 'lazy'; frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'; frame.allowFullscreen = true; frame.style.cssText = 'width:100%;height:100%;border:0'; box.append(frame); }
        else { const v = make('video'); v.src = safeUrl(item.url || ''); v.controls = true; v.preload = 'metadata'; v.playsInline = true; box.append(v); }
      } else { const img = make('img'); img.src = safeUrl(item.url || ''); img.alt = item.title || 'तल्हारी गावाचे छायाचित्र'; img.loading = 'lazy'; img.addEventListener('click', () => { if (typeof openLightbox === 'function') openLightbox(img); }); box.append(img); }
      card.append(box, make('div', 'gallery-video-caption', item.title || 'तल्हारी गाव')); (item.type === 'video' ? cmsVideos : cmsPhotos).append(card);
    });
    photos.append(cmsPhotos); videos.append(cmsVideos);
  }
  function renderUpdates(items) {
    const host = $('cmsUpdatesList'); if (!host) return; host.replaceChildren();
    items.filter(x => x && x.published !== false).forEach(x => { const article = make('article', 'card'); article.style.marginBottom = '12px'; article.append(make('h4', '', x.title || 'गावाची माहिती'), make('p', '', x.body || '')); if (x.date) article.append(make('small', '', x.date)); host.append(article); });
  }
  async function load() {
    try {
      const res = await fetch(`${DATA_URL}?v=${Date.now()}`, { cache: 'no-store' }); if (!res.ok) throw new Error('CMS data not found');
      const data = await res.json(); renderNotices(Array.isArray(data.notices) ? data.notices : []); renderMedia(Array.isArray(data.media) ? data.media : []); renderUpdates(Array.isArray(data.updates) ? data.updates : []);
      const stamp = $('cmsLastUpdated'); if (stamp) stamp.textContent = data.lastUpdated ? `शेवटचे अद्यतन: ${data.lastUpdated}` : '';
    } catch (err) { console.warn('Talhari CMS:', err); }
  }
  document.addEventListener('DOMContentLoaded', load);
})();
