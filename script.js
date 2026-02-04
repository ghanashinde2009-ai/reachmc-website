function copyIP() {
  navigator.clipboard.writeText("play.reachmc.fun");
  const ip = document.getElementById("ip");
  ip.innerText = "IP copied ✔";
  setTimeout(() => {
    ip.innerText = "play.reachmc.fun";
  }, 2000);
}
