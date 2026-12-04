document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("main img");

  images.forEach((img) => {
    // Exclude the homepage profile headshot
    if (img.dataset.noNewTab === "true" || img.alt === "Miles Woodford") {
      return;
    }

    img.classList.add("clickable-proof-img");
    img.title = "Open full image in a new tab";
    img.setAttribute("role", "button");
    img.setAttribute("tabindex", "0");

    const openInNewTab = (event) => {
      event.preventDefault();
      event.stopPropagation();
      const targetUrl = img.currentSrc || img.src;
      if (targetUrl) {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    };

    img.addEventListener("click", openInNewTab);
    img.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        openInNewTab(event);
      }
    });
  });
});
