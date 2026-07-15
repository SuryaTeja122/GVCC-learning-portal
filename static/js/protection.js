// Disable Right Click
document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

// Disable Keyboard Shortcuts
document.addEventListener("keydown", function (e) {

    if (e.key === "F12") {
        e.preventDefault();
    }

    if (e.ctrlKey && e.shiftKey &&
        (e.key === "I" || e.key === "J" || e.key === "C")) {
        e.preventDefault();
    }

    if (e.ctrlKey &&
        (e.key === "u" || e.key === "U")) {
        e.preventDefault();
    }

    if (e.ctrlKey &&
        (e.key === "s" || e.key === "S")) {
        e.preventDefault();
    }

});

document.addEventListener("visibilitychange", function () {

    const player = document.getElementById("videoPlayer");

    if (!player) return;

    if (document.hidden) {

        player.style.filter = "blur(25px)";
        player.pause();

    } else {

        player.style.filter = "none";

    }

});