let lastScroll = 0;
const header = document.querySelector(".tw-header");

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll === 0) {
    header.classList.remove("tw-header--hidden", "tw-header--dark");
  } else if (currentScroll > lastScroll) {
    header.classList.add("tw-header--hidden");
  } else {
    header.classList.remove("tw-header--hidden");
    header.classList.add("tw-header--dark");
  }

  lastScroll = currentScroll;
});

// TOGGLE MUTE

function toggleMute() {
  const vid = document.getElementById('tw-vid');
  const icon = document.getElementById('tw-mute-icon');
  vid.muted = !vid.muted;
  icon.src = vid.muted ? 'volume-mute.svg' : 'volume-up.svg';
}