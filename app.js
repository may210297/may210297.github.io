(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    scholar: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 14.27L4.76 13.3 4 13.71V17c0 2.21 3.58 4 8 4s8-1.79 8-4v-3.29l-.76-.41L12 17.27z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Render Hero
  document.getElementById("profile-name").textContent = data.profile.name;
  document.getElementById("profile-tagline").textContent = data.profile.tagline;

  const bioBox = document.getElementById("profile-bio");
  data.profile.bio.forEach((paragraph) => {
    bioBox.appendChild(el("p", "", paragraph));
  });

  const linksBox = document.getElementById("profile-links");
  data.profile.links.forEach((item) => {
    const a = el("a", "pill-btn");
    a.href = item.href;
    if (!item.href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    a.innerHTML = (ICONS[item.icon] || "") + "<span>" + item.label + "</span>";
    linksBox.appendChild(a);
  });

  // Render Publications
  const pubList = document.getElementById("pub-list");
  data.publications.forEach((pub) => {
    const card = el("article", "pub-card");
    card.id = "pub-" + pub.id;

    // Figure column
    const mediaBtn = el("button", "pub-media-btn");
    mediaBtn.type = "button";
    mediaBtn.setAttribute("aria-label", "Expand figure for " + pub.shortName);
    const img = document.createElement("img");
    img.src = pub.image;
    img.alt = pub.imageAlt;
    img.loading = "lazy";
    mediaBtn.appendChild(img);
    mediaBtn.appendChild(el("span", "pub-media-hint", "Click to inspect figure"));
    mediaBtn.addEventListener("click", () => openLightbox(pub.image, pub.imageAlt, pub.shortName + ": " + pub.title));
    card.appendChild(mediaBtn);

    // Info column
    const info = el("div", "pub-info");

    const badges = el("div", "pub-badges");
    badges.appendChild(el("span", "badge badge-venue", pub.venue));
    if (pub.role) {
      badges.appendChild(el("span", "badge badge-role", pub.role));
    }
    info.appendChild(badges);

    info.appendChild(el("h3", "pub-title", pub.title));

    const authorsP = el("p", "pub-authors");
    pub.authors.forEach((author, idx) => {
      const span = document.createElement("span");
      if (author.self) span.className = "author-self";
      span.textContent = author.name;
      authorsP.appendChild(span);
      if (author.marks) {
        const sup = document.createElement("sup");
        sup.textContent = author.marks;
        authorsP.appendChild(sup);
      }
      if (idx < pub.authors.length - 1) {
        authorsP.appendChild(document.createTextNode(", "));
      }
    });
    info.appendChild(authorsP);

    info.appendChild(el("p", "pub-summary", pub.summary));

    if (pub.metrics && pub.metrics.length) {
      const metricRow = el("div", "pub-metrics");
      pub.metrics.forEach((m) => metricRow.appendChild(el("span", "metric-chip", m)));
      info.appendChild(metricRow);
    }

    const actions = el("div", "pub-actions");
    pub.links.forEach((lnk) => {
      const a = el("a", "action-link", lnk.label);
      a.href = lnk.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      actions.appendChild(a);
    });

    const bibBtn = el("button", "action-btn", "BibTeX");
    bibBtn.type = "button";
    bibBtn.setAttribute("aria-expanded", "false");
    actions.appendChild(bibBtn);
    info.appendChild(actions);

    card.appendChild(info);

    // Collapsible BibTeX drawer
    const drawer = el("div", "bibtex-drawer");
    drawer.hidden = true;

    const drawerHeader = el("div", "bibtex-header");
    drawerHeader.appendChild(el("span", "bibtex-label", "BibTeX Citation"));
    const copyBtn = el("button", "copy-btn", "Copy");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(pub.bibtex).then(() => {
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1600);
      });
    });
    drawerHeader.appendChild(copyBtn);
    drawer.appendChild(drawerHeader);

    const pre = el("pre", "bibtex-code", pub.bibtex);
    drawer.appendChild(pre);
    card.appendChild(drawer);

    bibBtn.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      bibBtn.setAttribute("aria-expanded", String(open));
    });

    pubList.appendChild(card);
  });

  // Render Updates
  const updatesList = document.getElementById("updates-list");
  data.updates.forEach((item) => {
    const li = el("li", "update-item");
    li.appendChild(el("span", "update-date", item.date));
    li.appendChild(el("span", "update-text", item.text));
    updatesList.appendChild(li);
  });

  // Lightbox controls
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (evt) => {
    if (evt.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (evt) => {
    if (evt.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();
