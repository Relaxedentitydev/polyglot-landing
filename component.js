// Converted from component.extracted.js — chroma-key hero video logic,
// wired to the page's applyTheme()/toggleTheme() instead of duplicating
// theme state.
(function () {
  var timers = [];
  var activeVideoId = null;

  function currentMode() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function keyVideo(videoId, canvasId) {
    var video = document.getElementById(videoId);
    var canvas = document.getElementById(canvasId);
    if (!video || !canvas) return;
    var ctx = canvas.getContext('2d', { willReadFrequently: true });
    var MAX_W = 400;

    function sizeCanvas() {
      if (!video.videoWidth) return;
      var targetW = Math.min(MAX_W, video.videoWidth);
      var targetH = Math.round(targetW * (video.videoHeight / video.videoWidth));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
    }

    function tick() {
      try {
        sizeCanvas();
        if (video.readyState >= 2 && video.videoWidth && canvas.width) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          var scale = Math.min(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
          var dw = video.videoWidth * scale, dh = video.videoHeight * scale;
          var dx = (canvas.width - dw) / 2, dy = (canvas.height - dh) / 2;
          ctx.drawImage(video, dx, dy, dw, dh);
          var frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
          var d = frame.data;
          for (var i = 0; i < d.length; i += 4) {
            var r = d[i], g = d[i + 1], b = d[i + 2];
            if (g > 80 && g > r * 1.2 && g > b * 1.2) {
              var excess = Math.min(1, (g - Math.max(r, b)) / 60);
              d[i + 3] = 255 * (1 - excess);
            }
          }
          ctx.putImageData(frame, 0, 0);
        }
      } catch (e) {}
    }

    video.loop = true;
    video.addEventListener('ended', function () {
      video.currentTime = 0;
      video.play().catch(function () {});
    });
    video.play().catch(function () {});
    var rafId = null;
    function loop() {
      tick();
      rafId = requestAnimationFrame(loop);
    }
    loop();
    timers.push({ cancel: function () { if (rafId) cancelAnimationFrame(rafId); } });
  }

  function setupVideo() {
    var suffix = currentMode() === 'dark' ? 'Dark' : 'Light';
    var videoId = 'heroVideo' + suffix;
    var canvasId = 'heroCanvas' + suffix;
    if (activeVideoId === videoId) return;
    activeVideoId = videoId;
    try {
      keyVideo(videoId, canvasId);
    } catch (e) {
      console.warn('chroma-key setup failed', e);
    }
  }

  document.addEventListener('DOMContentLoaded', setupVideo);

  // Called by the page's toggleTheme() after it flips data-theme.
  window.onThemeChange = setupVideo;

  window.addEventListener('beforeunload', function () {
    timers.forEach(function (t) {
      if (t && typeof t.cancel === 'function') t.cancel();
      else clearInterval(t);
    });
  });
})();
