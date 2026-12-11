'use strict';
const $ = id => document.getElementById(id);
function decodeGift(hash) {
  if (!hash || hash.length > 12000) return null;
  try {
    const encoded = decodeURIComponent(hash.slice(1));
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) return null;
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    const message = new TextDecoder('utf-8', {fatal:true}).decode(bytes).trim();
    return message && [...message].length <= 2000 ? message : null;
  } catch { return null; }
}
const demo = new URLSearchParams(location.search).get('demo') === '1' && !location.hash;
const message = demo ? '오늘은 좋은 일이 생길 거예요.\n기대는 적당히 하세요.' : decodeGift(location.hash);
if (message === null) {
  $('page').classList.add('invalid');
  $('notice').hidden = false;
  $('notice').textContent = '선물 링크가 없거나 올바르지 않아요. 친구에게 받은 링크를 다시 열어주세요.';
} else {
  let opened = false;
  $('cookie-button').addEventListener('click', () => {
    if (opened) return;
    opened = true;
    const audio = $('crack');
    try { audio.currentTime = 0; audio.play().catch(() => {}); } catch {}
    $('page').classList.add('opened');
    $('cookie-button').hidden = true;
    $('intro').hidden = true;
    $('opened').hidden = false;
    $('result-title').hidden = false;
    $('message').textContent = message;
    $('paper').hidden = false;
  });
}
