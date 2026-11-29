// Click-to-load video embeds (no third-party requests before consent by click)
document.querySelectorAll('[data-embed]').forEach(function (box) {
  var btn = box.querySelector('button');
  if (!btn) return;
  btn.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = box.dataset.embed;
    f.title = box.dataset.title || 'Video';
    f.allow = 'fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    box.replaceChildren(f);
  });
});
