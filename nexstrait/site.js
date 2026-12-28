// Language switch: remembers the choice; ?lang=ja or ?lang=en in a link picks one.
{
  const root = document.documentElement;
  const buttons = document.querySelectorAll('.lang button');
  const show = lang => {
    root.lang = lang;
    document.title = root.dataset[lang];
    buttons.forEach(b => b.setAttribute('aria-pressed', b.value === lang));
  };
  buttons.forEach(b => b.addEventListener('click', () => {
    if (b.value !== root.lang && window.playPurpose && scrollY < innerHeight / 2) playPurpose();
    show(b.value);
    try { localStorage.setItem('nexstrait-lang', b.value); } catch (e) {}
  }));
  show(root.lang);
}
// Short introduction clips for the AI team members that have one.
document.querySelectorAll('.face[data-clip]').forEach(face => {
  const button = face.querySelector('button');
  button.addEventListener('click', () => {
    document.querySelectorAll('.face video').forEach(v => v.dispatchEvent(new Event('ended')));
    const video = document.createElement('video');
    video.src = face.dataset.clip;
    video.playsInline = true;
    video.controls = true;
    video.addEventListener('ended', () => { video.pause(); video.remove(); button.hidden = false; });
    face.append(video);
    button.hidden = true;
    video.play().catch(() => {});
  });
});
