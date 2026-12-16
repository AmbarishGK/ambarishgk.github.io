// Lightweight YouTube facade: loads iframe only on click for performance.

(function () {
  class LiteYouTube extends HTMLElement {
    connectedCallback() {
      const id = this.getAttribute("videoid");
      if (!id) return;
      const params = this.getAttribute("params") || "";
      const poster = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
      const isVertical = this.classList.contains("vertical");
      // Video title (optional) names the play button and the player for screen readers.
      const title = this.getAttribute("data-title") || "";
      const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      const label = title ? "Play video: " + title : "Play video";

      this.innerHTML =
        '<div class="lyt ' + (isVertical ? "vertical" : "") + '" part="button">' +
        '<img src="' +
        poster +
        '" alt="" loading="lazy" decoding="async">' +
        '<button aria-label="' + esc(label) + '"></button>' +
        "</div>";

      const wrapper = this.querySelector(".lyt");
      if (!wrapper) return;

      wrapper.addEventListener(
        "click",
        () => {
          const src =
            "https://www.youtube-nocookie.com/embed/" +
            encodeURIComponent(id) +
            "?autoplay=1&playsinline=1" +
            (params ? "&" + params : "");
          // Keep the .lyt box so the player stays 16:9 and fills the card.
          wrapper.innerHTML =
            '<iframe title="' + esc(title || "YouTube video") + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" src="' +
            src +
            '"></iframe>';
        },
        { passive: true, once: true }
      );
    }
  }

  if (!customElements.get("lite-youtube")) {
    customElements.define("lite-youtube", LiteYouTube);
  }
})();
