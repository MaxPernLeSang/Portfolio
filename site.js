/* Script commun aux quatre pages. Les projets viennent de projets.js. */
{
  const page = document.body.dataset.page;
  const projets = typeof PROJETS !== "undefined" ? PROJETS : [];
  const echapper = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lienProjet = (p) => "project.html#" + p.id;

  /* Une image qui ne charge pas laisse une case noire plutôt qu'une icône cassée */
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName !== "IMG") return;
    if (img.dataset.repli && img.src !== img.dataset.repli) return;
    img.classList.add("absente");
  }, true);

  /* Bouton « Copier l'adresse » */
  document.querySelectorAll("button.copier").forEach((bouton) => {
    const libelle = bouton.textContent;
    bouton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(bouton.dataset.texte);
        bouton.textContent = "Adresse copiée";
      } catch (e) {
        bouton.textContent = "Copie impossible, sélectionnez l'adresse";
      }
      setTimeout(() => { bouton.textContent = libelle; }, 2400);
    });
  });

  /* ACCUEIL : remplit les plans « projet », puis fait défiler le film */
  if (page === "accueil") {
    const recents = document.querySelector("[data-recents]");
    if (recents) {
      const n = parseInt(recents.dataset.recents, 10) || 8;
      recents.outerHTML = projets.slice(0, n).map((p) => `<section class="plan" data-projet="${echapper(p.id)}"><div class="cadre"></div></section>`).join("");
    }
    document.querySelectorAll("[data-projet]").forEach((plan) => {
      const p = projets.find((x) => x.id === plan.dataset.projet);
      if (!p) { plan.remove(); return; }
      plan.querySelector(".cadre").innerHTML =
        `<figure class="image-plan">
          <a href="${lienProjet(p)}" tabindex="-1"><img src="${echapper(p.couverture)}" alt="${echapper(p.alt || p.titre)}" decoding="async"></a>
          <figcaption class="legende"><a href="${lienProjet(p)}">${echapper(p.titre)}</a><span>${echapper(p.type)}, ${p.annee}</span></figcaption>
        </figure>`;
      /* Le format de l'image (portrait, paysage) sert à la mettre à la plus grande taille qui tient à l'écran */
      const img = plan.querySelector("img");
      const format = () => { if (img.naturalWidth) img.style.setProperty("--r", (img.naturalWidth / img.naturalHeight).toFixed(4)); };
      if (img.complete) format(); else img.addEventListener("load", format);
    });
    const compte = document.querySelector("[data-compte]");
    if (compte && projets.length) compte.textContent = `Voir les ${projets.length} projets`;

    const plans = [...document.querySelectorAll(".plan")];
    const cadres = plans.map((plan) => plan.querySelector(".cadre"));
    document.documentElement.classList.add("film");

    /*
      Fondu enchaîné : chaque plan est net quand il est au centre de l'écran,
      puis se dissout dans le suivant (les deux se croisent, comme au montage).
      La position suit le défilement avec un léger amorti, ce qui lisse les crans
      de la molette. Le plan qui arrive monte un peu, celui qui part s'éloigne.
    */
    const sansAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doux = (x) => x * x * (3 - 2 * x);
    const NET = 0.16;      // part du plan où l'image reste pleinement visible, de chaque côté du centre
    const FONDU = 0.5;     // longueur du fondu enchaîné, en hauteur de plan
    const DERIVE = 56;     // déplacement vertical maximal, en pixels
    let centres = [], hauteur = 1, lisse = window.scrollY, boucle = 0;

    const mesurer = () => {
      centres = plans.map((plan) => plan.offsetTop + plan.offsetHeight / 2);
      hauteur = plans[0].offsetHeight || 1;
    };
    const peindre = (y) => {
      const milieu = y + window.innerHeight / 2;
      plans.forEach((plan, i) => {
        const d = (centres[i] - milieu) / hauteur;
        const o = 1 - doux(Math.max(0, Math.min(1, (Math.abs(d) - NET) / FONDU)));
        const cadre = cadres[i];
        cadre.style.opacity = o.toFixed(3);
        cadre.style.transform = sansAnimation || o < 0.001 ? "" : `translate3d(0, ${(Math.max(-1, Math.min(1, d)) * DERIVE).toFixed(1)}px, 0) scale(${(1 - Math.min(1, Math.abs(d)) * 0.03).toFixed(4)})`;
        cadre.classList.toggle("visible", o > 0.01);
        if (i === 0) document.body.classList.toggle("au-debut", o > 0.5);
        cadre.querySelectorAll("video").forEach((v) => {
          if (o > 0.01 && v.offsetParent !== null) { if (v.paused) v.play().catch(() => {}); }
          else if (!v.paused) v.pause();
        });
      });
    };
    const tour = () => {
      const cible = window.scrollY;
      lisse = sansAnimation ? cible : lisse + (cible - lisse) * 0.14;
      if (Math.abs(cible - lisse) < 0.4) lisse = cible;
      peindre(lisse);
      boucle = lisse === cible ? 0 : requestAnimationFrame(tour);
    };
    const relancer = () => { if (!boucle) boucle = requestAnimationFrame(tour); };
    window.addEventListener("scroll", relancer, { passive: true });
    window.addEventListener("resize", () => { mesurer(); lisse = window.scrollY; peindre(lisse); });
    window.addEventListener("load", () => { mesurer(); relancer(); });
    mesurer();
    peindre(lisse);
  }

  /* LISTE DES PROJETS, regroupée par année */
  if (page === "projets") {
    const zone = document.querySelector("[data-liste]");
    const apercu = document.querySelector(".apercu img");
    const annees = [...new Set(projets.map((p) => p.annee))];
    zone.innerHTML = annees.map((a) =>
      `<section class="annee"><h2>${a}</h2><ul>${projets.filter((p) => p.annee === a).map((p) =>
        `<li><a class="projet-ligne" href="${lienProjet(p)}" data-image="${echapper(p.couverture)}">
          <img src="${echapper(p.couverture)}" alt="" loading="lazy" decoding="async">
          <span class="titre">${echapper(p.titre)}</span><span class="type">${echapper(p.type)}</span>
        </a></li>`).join("")}</ul></section>`).join("");
    const montrer = (lien) => {
      apercu.classList.remove("absente");
      apercu.src = lien.dataset.image;
      apercu.alt = lien.querySelector(".titre").textContent;
    };
    zone.querySelectorAll(".projet-ligne").forEach((lien) => {
      lien.addEventListener("mouseenter", () => montrer(lien));
      lien.addEventListener("focus", () => montrer(lien));
    });
    if (projets.length) montrer(zone.querySelector(".projet-ligne"));
  }

  /* PAGE D'UN PROJET : project.html#identifiant */
  if (page === "projet") {
    const zone = document.querySelector("[data-projet-zone]");
    const media = (p) => {
      const m = p.media || {};
      if (m.youtube) {
        const id = encodeURIComponent(m.youtube);
        return `<div class="media format-video"><button class="lecteur" type="button" data-youtube="${id}">
          <img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" alt="" data-repli="https://i.ytimg.com/vi/${id}/hqdefault.jpg">
          <span>Lire la vidéo</span></button></div>`;
      }
      if (m.video) {
        const affiche = m.affiche || m.video.replace(/\.(mp4|mov)$/i, ".jpg");
        return `<div class="media format-video"><video controls playsinline preload="metadata" poster="${echapper(affiche)}" src="${echapper(m.video)}"></video></div>`;
      }
      if (m.image) {
        return `<div class="media ${m.vertical ? "format-vertical" : "format-image"}"><img src="${echapper(m.image)}" alt="${echapper(p.alt || p.titre)}"></div>`;
      }
      return "";
    };
    const afficher = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const i = projets.findIndex((p) => p.id === id);
      if (i < 0) {
        document.title = "Projet introuvable, Maxime Périgny";
        zone.innerHTML = `<div class="introuvable"><h1 class="phrase">Ce projet n'existe pas, ou plus.</h1><p><a class="lien" href="projects.html">Voir tous les projets</a></p></div>`;
        return;
      }
      const p = projets[i];
      const suivant = projets[(i + 1) % projets.length];
      document.title = `${p.titre}, Maxime Périgny`;
      zone.innerHTML = `
        ${media(p)}
        <div class="fiche">
          <div>
            <h1>${echapper(p.titre)}</h1>
            <p class="texte">${echapper(p.texte)}</p>
            ${p.liens ? `<p class="liens">${p.liens.map(([t, u]) => `<a class="lien" href="${echapper(u)}" ${/\.(zip|dmg)$/i.test(u) ? "download" : 'target="_blank" rel="noopener"'}>${echapper(t)}</a>`).join("")}</p>` : ""}
          </div>
          <dl>${(p.infos || []).map(([d, v]) => `<dt>${echapper(d)}</dt><dd>${echapper(v)}</dd>`).join("")}</dl>
        </div>
        ${p.galerie ? `<div class="galerie">${p.galerie.map((src, n) => `<img src="${echapper(src)}" alt="${echapper(p.titre)}, photo ${n + 1}" loading="lazy" decoding="async">`).join("")}</div>` : ""}
        <a class="suivant" href="${lienProjet(suivant)}"><span>Projet suivant</span><strong>${echapper(suivant.titre)}</strong></a>`;

      zone.querySelectorAll("img[data-repli]").forEach((img) => {
        img.addEventListener("load", () => { if (img.naturalWidth < 200) img.src = img.dataset.repli; });
        img.addEventListener("error", () => { if (img.src !== img.dataset.repli) img.src = img.dataset.repli; });
      });
      zone.querySelectorAll(".lecteur").forEach((b) => b.addEventListener("click", () => {
        b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.youtube}?autoplay=1&rel=0" title="${echapper(p.titre)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      }));
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", afficher);
    afficher();
  }

  document.querySelectorAll("[data-annee]").forEach((el) => { el.textContent = new Date().getFullYear(); });
}
