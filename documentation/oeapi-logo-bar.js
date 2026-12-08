(function () {
  const logoRoot = '_media/website/logos_oeapi_users/';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // A group logo, when present, stays at the start of the row.
  // The Dutch round starts directly with an institution logo.
  const groups = [
    {
      folder: 'UNITA',
      logo: ['UNITA', 'UNITA.jpg'],
      institutions: [
        'Haute Ecole Specialisee de Suisse Occidentale.png',
        'Instituto Politécnico da Guarda.png',
        'Universidad de Zaragoza.png',
        'Universidad Pública de Navarra.png',
        'Universidade da Beira Interior.png',
        'Universita degli Studi di Torino.png',
        'Universitatea de Vest din Timisoara.jpg',
        'Universitatea Transilvania din Brasov.png',
        'Università degli Studi di Brescia.png',
        'Université de Pau et des Pays de l Adour.png',
        'Université Savoie Mont Blanc.png',
        'Yuriy Fedkovych Chernivtsi National University.png'
      ]
    },
    {
      folder: 'Euroteq',
      logo: ['EuroTeQ', 'Euroteq.svg'],
      institutions: [
        'Czech Technical University in Prague.gif',
        'Ecole Polytechnique.png',
        'Eindhoven University of Technology.png',
        'HEC Paris.png',
        'IESE Business School.gif',
        'Tallinn University of Technology.png',
        'Technical University of Denmark.png',
        'Technical University of Munich.gif'
      ]
    },
    {
      folder: 'NL_institutions',
      institutions: [
        'Aeres Hogeschool.jpg',
        'Amsterdamse Hogeschool voor de Kunsten.png',
        'ArtEZ Hogeschool voor de Kunsten.jpg',
        'avans hogeschool.jpg',
        'Breda University of Applied Sciences.png',
        'Christelijke Hogeschool Ede.png',
        'Codarts Rotterdam.png',
        'De Haagse Hogeschool.png',
        'Design Academy Eindhoven.jpg',
        'Driestar hogeschool.png',
        'Eindhoven University of Technology.png',
        'Erasmus Universiteit Rotterdam.png',
        'Firda.jpg',
        'Fontys Hogescholen.png',
        'Hanzehogeschool Groningen.png',
        'HAS green academy.jpg',
        'Hogeschool de Kempel.png',
        'Hogeschool der Kunsten Den Haag.jpg',
        'Hogeschool Inholland.gif',
        'Hogeschool iPabo.jpg',
        'Hogeschool Katholieke PABO Zwolle.jpeg',
        'Hogeschool Leiden.jpg',
        'Hogeschool Rotterdam.png',
        'Hogeschool Utrecht.png',
        'Hogeschool van Amsterdam.png',
        'Hogeschool van Arnhem en Nijmegen.png',
        'Hogeschool voor de Kunsten Utrecht.png',
        'Hogeschool Windesheim.png',
        'Iselinge Hogeschool.jpg',
        'Landstede MBO.png',
        'Maastricht University.png',
        'Marnix Academie.jpg',
        'NHL Stenden Hogeschool.png',
        'Open Universiteit.png',
        'Radboud Universiteit Nijmegen.webp',
        'Rijksuniversiteit Groningen.jpg',
        'ROC Aventus.png',
        'ROC Nijmegen.jpg',
        'ROC van Amsterdam-Flevoland.png',
        'Saxion.png',
        'Stichting Hogeschool Viaa.jpg',
        'Stichting Universiteit voor Humanistiek.png',
        'Technische Universiteit Delft.png',
        'Theologische Universiteit Kampen-Utrecht.jpg',
        'Thomas More Hogeschool.png',
        'Tilburg University.png',
        'Universiteit Leiden.png',
        'Universiteit Utrecht.jpg',
        'Universiteit van Amsterdam.png',
        'University of Twente.bmp',
        'Van Hall Larenstein.png',
        'Vrije Universiteit Amsterdam.jpg',
        'Wageningen University and Research.jpg'
      ]
    }
  ];

  let activeRow;
  let stopCurrentBar;

  // Shuffle a copy so each institution appears at most once per round.
  function shuffle(files) {
    const shuffled = files.slice();

    for (let index = shuffled.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
    }

    return shuffled;
  }

  // Animate the entire row so all logos fade together.
  function fade(row, from, to) {
    return row.animate(
      [{ opacity: from }, { opacity: to }],
      { duration: 400, easing: 'ease-in-out', fill: 'both' }
    );
  }

  function startLogoBar() {
    const row = document.querySelector('.oeapi-logo-bar-images');

    // Keep the current timer when Docsify changes other parts of the page.
    if (row === activeRow) return;

    stopCurrentBar?.();
    activeRow = row;
    if (!row) return;

    const bar = row.closest('.oeapi-logo-bar');
    const container = bar.parentElement;

    let timer;
    let animation;
    let round;
    let groupIndex = 0;
    let visibleCount = 0;

    // Calculate how many logos fit using the available width, padding and gap.
    // The logo width follows the min(17vw, 5rem) rule in theme.css.
    function countSlots() {
      const containerStyle = getComputedStyle(container);
      const barStyle = getComputedStyle(bar);
      const rowStyle = getComputedStyle(row);
      const rootFontSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const logoWidth = Math.min(window.innerWidth * 0.17, rootFontSize * 5);
      const gap = parseFloat(rowStyle.columnGap) || 0;
      const availableWidth = container.clientWidth
        - parseFloat(containerStyle.paddingLeft)
        - parseFloat(containerStyle.paddingRight)
        - parseFloat(barStyle.paddingLeft)
        - parseFloat(barStyle.paddingRight);

      return Math.max(1, Math.floor((availableWidth + gap) / (logoWidth + gap)));
    }

    // Resize the current selection in place. Keep its order until the next round.
    function fitRound() {
      if (!round || row !== activeRow) return;

      const count = Math.min(countSlots(), round.logos.length);
      if (count === visibleCount) return;

      const images = round.logos.slice(0, count).map(([name, file]) => {
        const image = new Image();
        image.alt = name;
        image.src = logoRoot + encodeURI(round.folder + '/' + file);
        return image;
      });

      row.replaceChildren(...images);
      visibleCount = count;
    }

    async function showNextRound() {
      if (row !== activeRow || !row.isConnected) return;

      // Keep the current selection while the tab is hidden.
      if (document.hidden) {
        timer = window.setTimeout(showNextRound, 1000);
        return;
      }

      // Fade out before replacing the logos. Skip the fade for reduced motion.
      if (round && !reducedMotion.matches) {
        animation = fade(row, 1, 0);
        await animation.finished.catch(() => {});
        if (row !== activeRow || !row.isConnected) return;
      }

      const fadeOut = animation;
      const group = groups[groupIndex];

      // Draw institutions only from the group shown in this round.
      const logos = shuffle(group.institutions).map(file => [
        file.replace(/\.[^.]+$/, ''),
        file
      ]);

      if (group.logo) logos.unshift(group.logo);

      round = { folder: group.folder, logos };
      visibleCount = 0;
      fitRound();

      animation = reducedMotion.matches ? null : fade(row, 0, 1);
      fadeOut?.cancel();

      if (animation) {
        await animation.finished.catch(() => {});
        if (row !== activeRow || !row.isConnected) return;

        animation.cancel();
        animation = null;
      }

      // Hold the visible row for three seconds before moving to the next group.
      groupIndex = (groupIndex + 1) % groups.length;
      timer = window.setTimeout(showNextRound, 3000);
    }

    // Recalculate when the content area or the viewport changes width.
    const resizeObserver = new ResizeObserver(fitRound);
    resizeObserver.observe(container);
    window.addEventListener('resize', fitRound);

    // Release the timer, animation and listeners when Docsify replaces the page.
    stopCurrentBar = function () {
      window.clearTimeout(timer);
      animation?.cancel();
      resizeObserver.disconnect();
      window.removeEventListener('resize', fitRound);
    };

    showNextRound();
  }

  // Docsify renders and replaces the homepage after this script can first run.
  new MutationObserver(startLogoBar).observe(document.documentElement, {
    childList: true,
    subtree: true
  });

  startLogoBar();
})();
