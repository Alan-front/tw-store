let lastScroll = 0;
const header = document.querySelector(".tw-header");
let hasAnimated = false;
const mainTitle = document.querySelector('.tw-main h1');

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll === 0) {
  header.classList.remove("tw-header--hidden", "tw-header--dark");
  mainTitle.classList.remove("hidden");
  if (hasAnimated) {
    mainTitle.classList.add("instant");
  }
} else if (currentScroll > lastScroll) {
  hasAnimated = true;
  mainTitle.classList.remove("instant");
  mainTitle.classList.add("hidden");
  header.classList.add("tw-header--hidden");
} else {
  hasAnimated = true;
  mainTitle.classList.remove("instant");
  mainTitle.classList.add("hidden");
  header.classList.remove("tw-header--hidden");
  header.classList.add("tw-header--dark");
}

  lastScroll = currentScroll;
});

// TOGGLE MUTE

function toggleMute() {
  const vid = document.getElementById("tw-vid");
  const icon = document.getElementById("tw-mute-icon");
  vid.muted = !vid.muted;
  icon.src = vid.muted ? "volume-mute.svg" : "volume-up.svg";
}


// LOGIN PANEL
const loginBtn = document.querySelector('.tw-icons a:last-child');
const loginPanel = document.querySelector('.tw-login-panel');
const loginClose = document.querySelector('.tw-login-close');
const loginBackdrop = document.querySelector('.tw-login-backdrop');

loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  loginPanel.classList.add('open');
  loginBackdrop.classList.add('open');
});

loginClose.addEventListener('click', () => {
  loginPanel.classList.remove('open');
  loginBackdrop.classList.remove('open');
});

loginBackdrop.addEventListener('click', () => {
  loginPanel.classList.remove('open');
  loginBackdrop.classList.remove('open');
});

// LOGIN / REGISTER SWITCH
const loginBody = document.querySelector('.tw-login-body');
const registerBody = document.querySelector('.tw-register-body');
const showRegister = document.querySelector('.tw-login-register a');
const showLogin = document.querySelector('.tw-show-login');
const registerBack = document.querySelector('.tw-register-back');

showRegister.addEventListener('click', (e) => {
  e.preventDefault();
  loginBody.style.display = 'none';
  registerBody.style.display = 'flex';
  loginPanel.scrollTop = 0;
});

showLogin.addEventListener('click', (e) => {
  e.preventDefault();
  registerBody.style.display = 'none';
  loginBody.style.display = 'flex';
  loginPanel.scrollTop = 0;
});

registerBack.addEventListener('click', () => {
  registerBody.style.display = 'none';
  loginBody.style.display = 'flex';
  loginPanel.scrollTop = 0;
});