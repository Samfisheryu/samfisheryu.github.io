(() => {
  const page = document.querySelector('.racing');
  const player = page.querySelector('#track-player');
  const playlist = page.querySelector('.playlist');
  const clips = [...playlist.querySelectorAll('.clip')];
  const watch = page.querySelector('.race-note a');
  const note = page.querySelector('.race-note span');
  const filter = page.querySelector('.car-filter');
  filter.hidden = false;
  filter.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    for (const option of filter.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(button === option));
    }
    for (const lap of page.querySelectorAll('tbody tr')) {
      lap.hidden = !!button.dataset.car && button.dataset.car !== lap.dataset.car;
    }
  });

  page.addEventListener('click', event => {
    const link = event.target.closest('a[data-play]');
    if (!link || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const {play} = link.dataset;
    const current = clips.find(clip => clip.dataset.play === play);
    if (!current) return;
    event.preventDefault();

    // The preview and playlist are local. Only contact YouTube when a visitor plays a clip.
    const url = new URL('https://www.youtube-nocookie.com/embed/' + play);
    url.search = new URLSearchParams({autoplay: '1', playsinline: '1', rel: '0'});
    const frame = document.createElement('iframe');
    frame.title = current.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = url.href;
    player.replaceChildren(frame);
    // Start embeds normally. Offer a direct YouTube deep link for laps later in a session.
    const seconds = Number(current.dataset.lapStart);
    const timestamp = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    watch.href = seconds ? current.href + '&t=' + seconds + 's' : current.href;
    watch.textContent = seconds ? 'Watch from ' + timestamp + ' on YouTube ↗' : 'Watch on YouTube ↗';
    note.textContent = current.dataset.note;
    for (const clip of clips) clip.removeAttribute('aria-current');
    current.setAttribute('aria-current', 'true');
    if (playlist.scrollWidth > playlist.clientWidth) {
      playlist.scrollLeft = current.offsetLeft - (playlist.clientWidth - current.offsetWidth) / 2;
    }
    if (link !== current) frame.focus({preventScroll: true});
    const rect = player.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight || link.closest('table')) {
      player.scrollIntoView({block: 'center'});
    }
  });
})();
