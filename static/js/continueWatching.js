const videoPlayer = document.getElementById("videoPlayer");

if (videoPlayer) {

    const videoId = window.location.pathname;

    const progressBar = document.getElementById("progressBar");

    // Resume video
    const savedTime = localStorage.getItem(videoId);

    if (savedTime) {

        videoPlayer.currentTime = parseFloat(savedTime);

    }

    function updateProgress() {

        if (!videoPlayer.duration) return;

        const percent = (videoPlayer.currentTime / videoPlayer.duration) * 100;

        if (progressBar) {

            progressBar.style.width = percent + "%";

document.getElementById("progressText").innerHTML =
Math.round(percent) + "%";
        }

    }

    videoPlayer.addEventListener("timeupdate", function () {

        updateProgress();

    });

    setInterval(function () {

        if (!videoPlayer.paused) {

            localStorage.setItem(videoId, videoPlayer.currentTime);

        }

    }, 5000);

}