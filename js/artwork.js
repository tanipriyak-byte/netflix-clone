/**
 * Deterministic cinematic SVG artwork & avatar generator.
 * Ensures 100% reliable, offline-capable, crisp posters and widescreen backdrops
 * without broken external image URLs.
 */
(function (global) {
  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function hashCode(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function renderMotif(motif, w, h, accent, accent2, seed) {
    switch (motif) {
      case 'upside-down':
        return `
          <circle cx="${w * 0.68}" cy="${h * 0.35}" r="${h * 0.34}" fill="${accent}" opacity="0.24"/>
          <path d="M0 ${h * 0.72} L${w * 0.12} ${h * 0.5} L${w * 0.22} ${h * 0.74} L${w * 0.36} ${h * 0.45} L${w * 0.52} ${h * 0.76} L${w * 0.68} ${h * 0.48} L${w * 0.84} ${h * 0.74} L${w} ${h * 0.55} L${w} ${h} L0 ${h} Z" fill="#07050a" opacity="0.92"/>
          <path d="M${w * 0.55} 0 Q${w * 0.65} ${h * 0.4} ${w * 0.48} ${h * 0.85}" stroke="${accent}" stroke-width="2" fill="none" opacity="0.45"/>
          <line x1="0" y1="${h * 0.82}" x2="${w}" y2="${h * 0.82}" stroke="${accent}" stroke-width="1.5" opacity="0.35"/>
        `;
      case 'witcher':
        return `
          <circle cx="${w * 0.66}" cy="${h * 0.36}" r="${h * 0.25}" fill="${accent2}" opacity="0.28"/>
          <circle cx="${w * 0.66}" cy="${h * 0.36}" r="${h * 0.17}" fill="none" stroke="#d4d4d8" stroke-width="2.5" opacity="0.55"/>
          <polygon points="${w * 0.66},${h * 0.21} ${w * 0.74},${h * 0.44} ${w * 0.58},${h * 0.44}" fill="none" stroke="#e4e4e7" stroke-width="2" opacity="0.65"/>
          <path d="M0 ${h * 0.78} Q${w * 0.3} ${h * 0.62} ${w * 0.58} ${h * 0.76} T${w} ${h * 0.7} L${w} ${h} L0 ${h} Z" fill="#09090b"/>
        `;
      case 'paris':
        return `
          <circle cx="${w * 0.65}" cy="${h * 0.32}" r="${h * 0.32}" fill="${accent}" opacity="0.2"/>
          <polygon points="${w * 0.64},${h * 0.22} ${w * 0.84},${h * 0.78} ${w * 0.44},${h * 0.78}" fill="none" stroke="${accent2}" stroke-width="2.2" opacity="0.7"/>
          <line x1="${w * 0.64}" y1="${h * 0.22}" x2="${w * 0.64}" y2="${h * 0.78}" stroke="${accent2}" stroke-width="1.5" opacity="0.55"/>
          <line x1="${w * 0.54}" y1="${h * 0.5}" x2="${w * 0.74}" y2="${h * 0.5}" stroke="${accent2}" stroke-width="1.5" opacity="0.55"/>
          <rect x="0" y="${h * 0.78}" width="${w}" height="${h * 0.22}" fill="#05070e"/>
        `;
      case 'slasher':
        return `
          <rect x="${w * 0.52}" y="${h * 0.14}" width="${w * 0.34}" height="${h * 0.62}" rx="6" fill="none" stroke="${accent}" stroke-width="3" opacity="0.65"/>
          <rect x="${w * 0.55}" y="${h * 0.17}" width="${w * 0.28}" height="${h * 0.56}" rx="4" fill="${accent}" opacity="0.14"/>
          <path d="M${w * 0.42} ${h * 0.85} L${w * 0.9} ${h * 0.15}" stroke="${accent2}" stroke-width="3" opacity="0.5"/>
        `;
      case 'heist':
        return `
          <rect x="${w * 0.56}" y="${h * 0.16}" width="${w * 0.26}" height="${h * 0.66}" rx="20" fill="${accent}" opacity="0.88"/>
          <circle cx="${w * 0.69}" cy="${h * 0.44}" r="${h * 0.16}" fill="#f8fafc" opacity="0.9"/>
          <path d="M${w * 0.62} ${h * 0.42} Q${w * 0.69} ${h * 0.48} ${w * 0.76} ${h * 0.42}" stroke="#111" stroke-width="3" fill="none"/>
        `;
      case 'chess':
        return `
          <g opacity="0.22" fill="${accent2}">
            <rect x="${w * 0.48}" y="${h * 0.22}" width="${w * 0.11}" height="${h * 0.18}"/>
            <rect x="${w * 0.70}" y="${h * 0.22}" width="${w * 0.11}" height="${h * 0.18}"/>
            <rect x="${w * 0.59}" y="${h * 0.40}" width="${w * 0.11}" height="${h * 0.18}"/>
            <rect x="${w * 0.81}" y="${h * 0.40}" width="${w * 0.11}" height="${h * 0.18}"/>
          </g>
          <path d="M${w * 0.68} ${h * 0.18} L${w * 0.74} ${h * 0.34} L${w * 0.71} ${h * 0.34} L${w * 0.77} ${h * 0.68} L${w * 0.59} ${h * 0.68} L${w * 0.65} ${h * 0.34} L${w * 0.62} ${h * 0.34} Z" fill="${accent}" opacity="0.8"/>
        `;
      case 'dojo':
        return `
          <circle cx="${w * 0.68}" cy="${h * 0.46}" r="${h * 0.28}" fill="${accent}" opacity="0.82"/>
          <circle cx="${w * 0.68}" cy="${h * 0.46}" r="${h * 0.21}" fill="${accent2}" opacity="0.35"/>
          <path d="M0 ${h * 0.76} L${w} ${h * 0.76} L${w} ${h} L0 ${h} Z" fill="#09090b"/>
        `;
      case 'regency':
        return `
          <circle cx="${w * 0.68}" cy="${h * 0.38}" r="${h * 0.3}" fill="none" stroke="${accent2}" stroke-width="2" opacity="0.45"/>
          <circle cx="${w * 0.68}" cy="${h * 0.38}" r="${h * 0.22}" fill="none" stroke="${accent}" stroke-width="1.5" opacity="0.65"/>
          <circle cx="${w * 0.68}" cy="${h * 0.38}" r="${h * 0.1}" fill="${accent2}" opacity="0.3"/>
        `;
      default: {
        const cx1 = w * (0.52 + (seed % 25) / 100);
        const cy1 = h * (0.28 + (seed % 22) / 100);
        return `
          <circle cx="${cx1}" cy="${cy1}" r="${h * 0.34}" fill="${accent}" opacity="0.28"/>
          <circle cx="${cx1 + w * 0.12}" cy="${cy1 + h * 0.14}" r="${h * 0.2}" fill="${accent2}" opacity="0.22"/>
          <path d="M0 ${h * 0.78} Q${w * 0.42} ${h * 0.64} ${w} ${h * 0.74} L${w} ${h} L0 ${h} Z" fill="#070709" opacity="0.85"/>
        `;
      }
    }
  }

  function createBackdropDataUrl(item) {
    const w = 1280;
    const h = 720;
    const [bg1, bg2, accent, accent2] = item.palette || ['#1a1a2e', '#09090b', '#E50914', '#f59e0b'];
    const seed = hashCode(item.id);
    const gid = `bg_${item.id.replace(/[^a-z0-9]/gi, '')}`;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
      <defs>
        <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="55%" stop-color="${bg2}"/>
          <stop offset="100%" stop-color="#0a0a0a"/>
        </linearGradient>
        <radialGradient id="${gid}_rad" cx="68%" cy="38%" r="58%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.38"/>
          <stop offset="60%" stop-color="${accent2}" stop-opacity="0.1"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#${gid})"/>
      <rect width="${w}" height="${h}" fill="url(#${gid}_rad)"/>
      ${renderMotif(item.motif, w, h, accent, accent2, seed)}
      <circle cx="${w * 0.85}" cy="${h * 0.22}" r="2" fill="#fff" opacity="0.35"/>
      <circle cx="${w * 0.78}" cy="${h * 0.14}" r="1.5" fill="#fff" opacity="0.25"/>
      <circle cx="${w * 0.52}" cy="${h * 0.18}" r="1.8" fill="#fff" opacity="0.2"/>
    </svg>`;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function createCardDataUrl(item, vertical = false) {
    const w = vertical ? 400 : 640;
    const h = vertical ? 580 : 360;
    const [bg1, bg2, accent, accent2] = item.palette || ['#1f1f2e', '#0c0c0f', '#E50914', '#fbbf24'];
    const seed = hashCode(item.id);
    const gid = `card_${item.id.replace(/[^a-z0-9]/gi, '')}_${vertical ? 'v' : 'h'}`;
    const safeTitle = escapeXml(item.title.toUpperCase());

    // Split long titles into 2 lines cleanly
    const words = item.title.toUpperCase().split(' ');
    let line1 = safeTitle;
    let line2 = '';
    if (words.length >= 3 || safeTitle.length > 16) {
      const mid = Math.ceil(words.length / 2);
      line1 = escapeXml(words.slice(0, mid).join(' '));
      line2 = escapeXml(words.slice(mid).join(' '));
    }

    const fontSize = vertical ? (line1.length > 13 ? 28 : 34) : (line1.length > 15 ? 30 : 36);
    const textY = vertical ? h - 84 : h - 54;

    const nBadge = item.isOriginal
      ? `<g transform="translate(18, 16)">
           <path d="M0 0h7l8 22V0h7v32h-7l-8-22v22H0V0z" fill="#E50914"/>
         </g>`
      : '';

    const julyBadge = item.july2021Highlight
      ? `<g transform="translate(${w - 118}, 16)">
           <rect width="102" height="22" rx="3" fill="#E50914"/>
           <text x="51" y="15" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="10" font-weight="800" letter-spacing="0.8">JULY 2021</text>
         </g>`
      : '';

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
      <defs>
        <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
        <linearGradient id="${gid}_fade" x1="0%" y1="30%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.92"/>
        </linearGradient>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#${gid})"/>
      ${renderMotif(item.motif, w, h, accent, accent2, seed)}
      <rect width="${w}" height="${h}" fill="url(#${gid}_fade)"/>
      ${nBadge}
      ${julyBadge}
      <text x="${vertical ? w / 2 : 24}" y="${line2 ? textY - 22 : textY}" text-anchor="${vertical ? 'middle' : 'start'}" fill="#ffffff" font-family="Impact, 'Arial Black', sans-serif" font-size="${fontSize}" letter-spacing="1.2">${line1}</text>
      ${line2 ? `<text x="${vertical ? w / 2 : 24}" y="${textY + 14}" text-anchor="${vertical ? 'middle' : 'start'}" fill="#e5e7eb" font-family="Impact, 'Arial Black', sans-serif" font-size="${fontSize - 3}" letter-spacing="1.2">${line2}</text>` : ''}
    </svg>`;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function createAvatarSvg(profile) {
    const color = profile.color || '#E50914';
    const isKids = Boolean(profile.isKids);
    if (isKids) {
      return `<svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kidsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#06b6d4"/>
            <stop offset="50%" stop-color="#ec4899"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#kidsGrad)"/>
        <text x="50" y="61" text-anchor="middle" fill="#fff" font-family="Arial Black, sans-serif" font-size="30" font-weight="900">kids</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 100 100" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="100" height="100" fill="${color}"/>
      <circle cx="32" cy="38" r="6" fill="#ffffff"/>
      <circle cx="68" cy="38" r="6" fill="#ffffff"/>
      <path d="M26 58 Q50 76 74 58" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" fill="none"/>
    </svg>`;
  }

  global.NetflixArtwork = {
    createBackdropDataUrl,
    createCardDataUrl,
    createAvatarSvg
  };
})(window);
