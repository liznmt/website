/* no boxes episodes: a thumbnail until play is pressed, then youtube (no-cookie) loads in its place */
(function () {
  'use strict';
  Array.prototype.forEach.call(document.querySelectorAll('.ep-play[data-yt]'), function (btn) {
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.yt + '?autoplay=1&rel=0&modestbranding=1';
      f.title = btn.getAttribute('aria-label').replace('play ', '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      btn.replaceWith(f);
    });
  });
}());
