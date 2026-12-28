document.querySelectorAll(".player").forEach((player) => {
  const button = player.querySelector(".player-poster");
  button.addEventListener("click", () => {
    const id = player.dataset.video;
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3";
    iframe.title = "Vídeo de Althierres Bazani";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    player.replaceChildren(iframe);
  });
});

document.querySelectorAll("[data-faq] article").forEach((item) => {
  const button = item.querySelector("button");
  button.addEventListener("click", () => {
    const open = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
});
