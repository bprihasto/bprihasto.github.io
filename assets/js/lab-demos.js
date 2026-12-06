(function () {
  'use strict';
  document.querySelectorAll('[data-demo-video]').forEach(function (player) {
    var button = player.querySelector('button');
    var template = player.querySelector('template');
    button.hidden = false;
    button.addEventListener('click', function () {
      var video = template.content.cloneNode(true);
      var frame = video.querySelector('iframe');
      player.replaceChildren(video);
      frame.focus();
    });
  });
})();
