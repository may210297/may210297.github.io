(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Hero
  document.getElementById("profile-name").textContent = data.profile.name;
  document.getElementById("profile-tagline").textContent = data.profile.tagline;
  document.getElementById("profile-bio").textContent = data.profile.bio;

  const linksBox = document.getElementById("profile-links");
  data.profile.links.forEach((item, idx) => {
    const a = el("a", "", item.label);
    a.href = item.href;
    if (!item.href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    linksBox.appendChild(a);
    if (idx < data.profile.links.length - 1) {
      linksBox.appendChild(el("span", "link-sep", "/"));
    }
  });

  // Publications
  const pubList = document.getElementById("pub-list");
  data.publications.forEach((pub) => {
    const row = el("article", "pub-row");
    row.id = "pub-" + pub.id;

    // Compact thumbnail
    const thumbBtn = el("button", "pub-thumb");
    thumbBtn.type = "button";
    thumbBtn.title = "Click to zoom figure";
    thumbBtn.setAttribute("aria-label", "Inspect figure for " + pub.shortName);
    const img = document.createElement("img");
    img.src = pub.image;
    img.alt = pub.imageAlt;
    img.loading = "lazy";
    thumbBtn.appendChild(img);
    thumbBtn.addEventListener("click", () => openLightbox(pub.image, pub.imageAlt, pub.shortName + ": " + pub.title));
    row.appendChild(thumbBtn);

    // Dense academic metadata column
    const body = el("div", "pub-body");

    const titleH3 = el("h3", "pub-title");
    const titleA = el("a", "", pub.title);
    titleA.href = pub.titleHref || pub.links[0].href;
    titleA.target = "_blank";
    titleA.rel = "noopener noreferrer";
    titleH3.appendChild(titleA);
    body.appendChild(titleH3);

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
    body.appendChild(authorsP);

    const venueP = el("p", "pub-venue-line");
    venueP.appendChild(el("span", "pub-venue", pub.venue));
    if (pub.role) {
      venueP.appendChild(document.createTextNode(" "));
      venueP.appendChild(el("span", "pub-role", "(" + pub.role + ")"));
    }
    body.appendChild(venueP);

    const linksP = el("p", "pub-links");
    pub.links.forEach((lnk) => {
      const a = el("a", "", lnk.label);
      a.href = lnk.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      linksP.appendChild(a);
      linksP.appendChild(el("span", "link-sep", "/"));
    });
    const bibBtn = el("button", "bib-toggle", "bibtex");
    bibBtn.type = "button";
    bibBtn.setAttribute("aria-expanded", "false");
    linksP.appendChild(bibBtn);
    body.appendChild(linksP);

    body.appendChild(el("p", "pub-summary", pub.summary));

    // Collapsible BibTeX
    const drawer = el("div", "bibtex-drawer");
    drawer.hidden = true;
    const header = el("div", "bibtex-header");
    header.appendChild(el("span", "bibtex-label", "BibTeX"));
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
    header.appendChild(copyBtn);
    drawer.appendChild(header);
    drawer.appendChild(el("pre", "bibtex-code", pub.bibtex));
    body.appendChild(drawer);

    bibBtn.addEventListener("click", () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      bibBtn.setAttribute("aria-expanded", String(open));
    });

    row.appendChild(body);
    pubList.appendChild(row);
  });

  // Technical Blogs (auto-hidden when empty so no "Coming soon" clutter appears)
  const blogsSection = document.querySelector('[data-section="blogs"]');
  const navBlogs = document.getElementById("nav-blogs");
  const blogList = document.getElementById("blog-list");
  if (blogsSection && blogList && Array.isArray(data.blogs) && data.blogs.length > 0) {
    blogsSection.id = "blogs";
    blogsSection.hidden = false;
    if (navBlogs) navBlogs.hidden = false;
    data.blogs.forEach((post) => {
      const li = el("li", "blog-item");
      li.appendChild(el("span", "blog-date", post.date));
      const body = el("div", "");
      const line = el("div", "");
      const a = el("a", "blog-title", post.title);
      a.href = post.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      line.appendChild(a);
      const metaParts = [post.org, post.role].filter(Boolean);
      if (metaParts.length) {
        line.appendChild(el("span", "blog-meta", "· " + metaParts.join(" · ")));
      }
      body.appendChild(line);
      if (post.summary) {
        body.appendChild(el("p", "blog-summary", post.summary));
      }
      li.appendChild(body);
      blogList.appendChild(li);
    });
  }

  // Education & Experience
  const eduList = document.getElementById("education-list");
  if (eduList && data.education) {
    data.education.forEach((item) => {
      const li = el("li", "timeline-item");
      li.appendChild(el("span", "timeline-period", item.period));
      const main = el("span", "timeline-main");
      main.appendChild(el("strong", "", item.school));
      main.appendChild(el("span", "timeline-detail", ", " + item.degree));
      li.appendChild(main);
      eduList.appendChild(li);
    });
  }

  const expList = document.getElementById("experience-list");
  if (expList && data.experience) {
    data.experience.forEach((item) => {
      const li = el("li", "timeline-item");
      li.appendChild(el("span", "timeline-period", item.period));
      const main = el("span", "timeline-main");
      main.appendChild(el("strong", "", item.org));
      main.appendChild(el("span", "timeline-detail", ", " + item.role));
      li.appendChild(main);
      expList.appendChild(li);
    });
  }

  // Updates
  const updatesList = document.getElementById("updates-list");
  data.updates.forEach((item) => {
    const li = el("li", "update-item");
    li.appendChild(el("span", "update-date", item.date));
    li.appendChild(el("span", "update-text", item.text));
    updatesList.appendChild(li);
  });

  // Lightbox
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
