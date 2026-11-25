'use strict';

document.querySelectorAll('video').forEach(function (video) {
    video.addEventListener('play', function () {
        document.querySelectorAll('video').forEach(function (other) {
            if (other !== video && !other.paused) other.pause();
        });
    });
});

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting && !entry.target.paused) entry.target.pause();
        });
    });
    document.querySelectorAll('video').forEach(function (video) { observer.observe(video); });
}
