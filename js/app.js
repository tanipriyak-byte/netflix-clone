/**
 * Netflix Clone (July 2021) - Dynamic UI Engine
 */
(function () {
  const { PROFILES, NOTIFICATIONS, TITLES } = window.NetflixCatalog;
  const { createBackdropDataUrl, createCardDataUrl, createAvatarSvg } = window.NetflixArtwork;

  // ---------------- STATE ----------------
  const STORAGE_KEY = 'netflix_clone_2021_state_v1';

  const defaultState = {
    profileId: 'alex',
    nav: 'home', // home | tv | movies | new | mylist | kids
    genre: 'all',
    searchQuery: '',
    heroIndex: 0,
    isMuted: true,
    myListByProfile: {
      alex: ['stranger-things', 'fear-street-1994', 'lupin', 'queens-gambit'],
      maya: ['bridgerton', 'never-have-i-ever', 'outer-banks', 'enola-holmes'],
      kids: ['mitchells-vs-machines', 'trollhunters-titans', 'enola-holmes'],
      guest: ['stranger-things', 'the-witcher']
    },
    likedByProfile: {
      alex: ['stranger-things', 'queens-gambit'],
      maya: ['never-have-i-ever'],
      kids: ['mitchells-vs-machines'],
      guest: []
    },
    continueProgress: {
      'stranger-things': 68,
      'lupin': 42,
      'money-heist': 80,
      'queens-gambit': 88,
      'cobra-kai': 35
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        myListByProfile: { ...defaultState.myListByProfile, ...(parsed.myListByProfile || {}) },
        likedByProfile: { ...defaultState.likedByProfile, ...(parsed.likedByProfile || {}) },
        continueProgress: { ...defaultState.continueProgress, ...(parsed.continueProgress || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  let activeModalTitle = null;
  let playerState = {
    isOpen: false,
    isPlaying: true,
    titleObj: null,
    episodeLabel: '',
    seasonNum: null,
    epIndex: 0,
    currentSec: 48,
    totalSec: 2520,
    timerId: null,
    animId: null
  };
  let toastTimeout = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        profileId: state.profileId,
        myListByProfile: state.myListByProfile,
        likedByProfile: state.likedByProfile,
        continueProgress: state.continueProgress
      }));
    } catch {
      // ignore storage errors in restricted contexts
    }
  }

  // ---------------- DOM HELPERS ----------------
  const $ = (id) => document.getElementById(id);

  function getActiveProfile() {
    return PROFILES.find((p) => p.id === state.profileId) || PROFILES[0];
  }

  function getMyList() {
    return state.myListByProfile[state.profileId] || [];
  }

  function getLikedList() {
    return state.likedByProfile[state.profileId] || [];
  }

  function isInMyList(id) {
    return getMyList().includes(id);
  }

  function isLiked(id) {
    return getLikedList().includes(id);
  }

  function toggleMyList(id) {
    const list = [...getMyList()];
    const idx = list.indexOf(id);
    const titleObj = TITLES.find((t) => t.id === id);
    if (idx === -1) {
      list.push(id);
      showToast(`Added "${titleObj ? titleObj.title : 'Title'}" to My List`);
    } else {
      list.splice(idx, 1);
      showToast(`Removed "${titleObj ? titleObj.title : 'Title'}" from My List`);
    }
    state.myListByProfile[state.profileId] = list;
    saveState();
    updateMyListBadge();
    refreshActiveViews();
  }

  function toggleLike(id) {
    const list = [...getLikedList()];
    const idx = list.indexOf(id);
    if (idx === -1) {
      list.push(id);
      showToast('Rated Thumbs Up');
    } else {
      list.splice(idx, 1);
      showToast('Rating removed');
    }
    state.likedByProfile[state.profileId] = list;
    saveState();
    refreshActiveViews();
  }

  function showToast(msg) {
    const toast = $('toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2400);
  }

  // ---------------- FILTERED CATALOG HELPERS ----------------
  function getCatalogForProfile() {
    const profile = getActiveProfile();
    if (profile.isKids || state.nav === 'kids') {
      return TITLES.filter((t) => t.isKidsFriendly || t.maturity === 'TV-Y7' || t.maturity === 'PG' || t.maturity === 'PG-13');
    }
    return TITLES;
  }

  function getHeroPool() {
    const base = getCatalogForProfile();
    let pool = base;
    if (state.nav === 'tv') pool = base.filter((t) => t.type === 'series');
    else if (state.nav === 'movies') pool = base.filter((t) => t.type === 'movie');
    const featured = pool.filter((t) => t.featured);
    return featured.length ? featured : pool;
  }

  // ---------------- NAVBAR & PROFILE UI ----------------
  function renderProfileUI() {
    const profile = getActiveProfile();
    $('current-profile-avatar').innerHTML = createAvatarSvg(profile);

    // Dropdown switcher list
    const listEl = $('profile-switcher-list');
    listEl.innerHTML = PROFILES.filter((p) => p.id !== profile.id)
      .map(
        (p) => `
        <button data-switch-profile="${p.id}" class="w-full text-left px-4 py-1.5 hover:underline text-gray-200 flex items-center gap-2.5 cursor-pointer">
          <div class="w-7 h-7 rounded overflow-hidden flex-shrink-0">${createAvatarSvg(p)}</div>
          <span>${p.name}</span>
        </button>
      `
      )
      .join('');

    listEl.querySelectorAll('[data-switch-profile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchProfile(btn.getAttribute('data-switch-profile'));
        $('profile-dropdown').classList.add('hidden');
      });
    });

    // Profile gate grid
    const gateGrid = $('profile-gate-grid');
    gateGrid.innerHTML = PROFILES.map(
      (p) => `
      <button data-gate-profile="${p.id}" class="group flex flex-col items-center gap-3 cursor-pointer focus:outline-none">
        <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-md overflow-hidden border-2 ${p.id === profile.id ? 'border-white' : 'border-transparent'} group-hover:border-white transition transform group-hover:scale-105 shadow-xl">
          ${createAvatarSvg(p)}
        </div>
        <span class="text-sm sm:text-lg ${p.id === profile.id ? 'text-white font-semibold' : 'text-[#808080]'} group-hover:text-white transition">${p.name}</span>
      </button>
    `
    ).join('');

    gateGrid.querySelectorAll('[data-gate-profile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchProfile(btn.getAttribute('data-gate-profile'));
        $('profile-gate').classList.add('hidden');
      });
    });

    updateMyListBadge();
  }

  function switchProfile(profileId) {
    state.profileId = profileId;
    const profile = getActiveProfile();
    if (profile.isKids) {
      state.nav = 'kids';
    } else if (state.nav === 'kids') {
      state.nav = 'home';
    }
    state.heroIndex = 0;
    state.genre = 'all';
    saveState();
    renderProfileUI();
    renderMainView();
    showToast(`Switched profile to ${profile.name}`);
  }

  function updateMyListBadge() {
    const count = getMyList().length;
    const badge = $('mylist-badge');
    if (count > 0) {
      badge.textContent = count;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  function renderNotifications() {
    const listEl = $('notif-list');
    listEl.innerHTML = NOTIFICATIONS.map((n) => {
      const titleObj = TITLES.find((t) => t.id === n.titleId) || TITLES[0];
      return `
        <button data-notif-title="${titleObj.id}" class="w-full text-left px-4 py-3 hover:bg-white/10 transition flex items-start gap-3 cursor-pointer">
          <img src="${createCardDataUrl(titleObj, false)}" alt="${titleObj.title}" class="w-20 h-12 object-cover rounded flex-shrink-0 border border-white/10" />
          <div class="min-w-0 flex-1">
            <p class="text-[13px] font-semibold text-gray-100 leading-snug">${n.headline}</p>
            <p class="text-xs text-gray-400 line-clamp-2 mt-0.5">${n.subtext}</p>
            <span class="text-[11px] text-gray-500 mt-1 block">${n.date}</span>
          </div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('[data-notif-title]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('notif-dropdown').classList.add('hidden');
        $('notif-dot').classList.add('hidden');
        const t = TITLES.find((item) => item.id === btn.getAttribute('data-notif-title'));
        if (t) openDetailModal(t);
      });
    });
  }

  // ---------------- HERO RENDERING ----------------
  function renderHero() {
    const pool = getHeroPool();
    if (!pool.length) {
      $('hero-section').classList.add('hidden');
      return;
    }
    const item = pool[state.heroIndex % pool.length];
    $('hero-section').classList.remove('hidden');

    $('hero-backdrop').src = createBackdropDataUrl(item);
    $('hero-backdrop').alt = item.title;
    $('hero-badge').style.display = item.isOriginal ? 'flex' : 'none';
    $('hero-type-label').textContent = item.type === 'series' ? 'SERIES' : 'FILM';
    $('hero-title').textContent = item.title;
    $('hero-synopsis').textContent = item.synopsis;
    $('hero-maturity-pill').textContent = item.maturity;

    const metaParts = [];
    if (item.top10Rank) {
      metaParts.push(`<span class="inline-flex items-center gap-1.5"><span class="bg-[#E50914] text-white text-[10px] font-black px-1.5 py-0.5 rounded-sm leading-tight">TOP<br/>10</span><span>#${item.top10Rank} in the U.S. Today</span></span>`);
    }
    metaParts.push(`<span class="text-[#46d369]">${item.match}% Match</span>`);
    metaParts.push(`<span class="text-gray-300">${item.releaseYear}</span>`);
    metaParts.push(`<span class="text-gray-300">${item.duration}</span>`);
    if (item.july2021Highlight) {
      metaParts.push(`<span class="bg-white/15 border border-white/25 text-xs px-2 py-0.5 rounded text-white">July 2021 Release</span>`);
    }
    $('hero-meta').innerHTML = metaParts.join('<span class="text-gray-500">•</span>');

    $('hero-play-btn').onclick = () => openPlayer(item);
    $('hero-info-btn').onclick = () => openDetailModal(item);
  }

  // ---------------- CARD BUILDER ----------------
  function createCardElement(item, { vertical = false, showProgress = false, top10Rank = null } = {}) {
    const wrapper = document.createElement('div');
    const inList = isInMyList(item.id);
    const liked = isLiked(item.id);
    const progressVal = state.continueProgress[item.id] ?? item.progress ?? 0;

    if (top10Rank !== null) {
      wrapper.className = 'flex-shrink-0 flex items-end group cursor-pointer select-none';
      wrapper.innerHTML = `
        <svg class="w-16 sm:w-20 h-36 sm:h-44 -mr-4 sm:-mr-5 z-0 flex-shrink-0" viewBox="0 0 110 150">
          <text x="55" y="140" text-anchor="middle" font-size="146" class="top10-number">${top10Rank}</text>
        </svg>
        <div class="netflix-card relative w-28 sm:w-36 h-40 sm:h-52 rounded overflow-hidden bg-[#222] z-10 flex-shrink-0">
          <img src="${createCardDataUrl(item, true)}" alt="${item.title}" class="w-full h-full object-cover" loading="lazy" />
          <div class="card-overlay absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-2.5 flex flex-col justify-end">
            <div class="flex items-center gap-1.5 mb-2">
              <button data-action="play" title="Play" class="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition cursor-pointer">
                <svg class="w-3.5 h-3.5 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M6 4l15 8-15 8V4z"/></svg>
              </button>
              <button data-action="mylist" title="${inList ? 'Remove from My List' : 'Add to My List'}" class="w-7 h-7 rounded-full border border-white/70 bg-black/60 text-white flex items-center justify-center hover:border-white transition cursor-pointer">
                ${inList ? checkSvg('w-3.5 h-3.5') : plusSvg('w-3.5 h-3.5')}
              </button>
              <button data-action="info" title="More Info" class="ml-auto w-7 h-7 rounded-full border border-white/70 bg-black/60 text-white flex items-center justify-center hover:border-white transition cursor-pointer">
                ${chevronDownSvg('w-3.5 h-3.5')}
              </button>
            </div>
            <p class="text-[11px] font-bold text-[#46d369]">${item.match}% Match</p>
            <p class="text-[10px] text-gray-300 truncate">${item.genres.slice(0, 2).join(' • ')}</p>
          </div>
        </div>
      `;
    } else {
      const sizeClasses = vertical
        ? 'w-36 sm:w-44 md:w-48 h-52 sm:h-64 md:h-72'
        : 'w-52 sm:w-64 md:w-72 aspect-video';

      wrapper.className = `netflix-card relative flex-shrink-0 ${sizeClasses} rounded overflow-hidden bg-[#222] cursor-pointer group`;
      wrapper.innerHTML = `
        <img src="${createCardDataUrl(item, vertical)}" alt="${item.title}" class="w-full h-full object-cover" loading="lazy" />
        ${
          showProgress && progressVal > 0
            ? `<div class="absolute bottom-0 inset-x-0 h-1 bg-white/30 z-10">
                 <div class="h-full bg-[#E50914]" style="width: ${Math.min(100, progressVal)}%"></div>
               </div>`
            : ''
        }
        <div class="card-overlay absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10 p-3 flex flex-col justify-end">
          <div class="flex items-center gap-1.5 mb-2">
            <button data-action="play" title="Play" class="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200 transition cursor-pointer">
              <svg class="w-4 h-4 fill-current ml-0.5" viewBox="0 0 24 24"><path d="M6 4l15 8-15 8V4z"/></svg>
            </button>
            <button data-action="mylist" title="${inList ? 'Remove from My List' : 'Add to My List'}" class="w-8 h-8 rounded-full border border-white/70 bg-black/60 text-white flex items-center justify-center hover:border-white transition cursor-pointer">
              ${inList ? checkSvg('w-4 h-4') : plusSvg('w-4 h-4')}
            </button>
            <button data-action="like" title="Thumbs Up" class="w-8 h-8 rounded-full border ${liked ? 'border-white bg-white/20' : 'border-white/70 bg-black/60'} text-white flex items-center justify-center hover:border-white transition cursor-pointer">
              ${thumbSvg('w-4 h-4', liked)}
            </button>
            <button data-action="info" title="More Info" class="ml-auto w-8 h-8 rounded-full border border-white/70 bg-black/60 text-white flex items-center justify-center hover:border-white transition cursor-pointer">
              ${chevronDownSvg('w-4 h-4')}
            </button>
          </div>
          <div class="flex items-center gap-2 text-[11px] font-semibold">
            <span class="text-[#46d369]">${item.match}% Match</span>
            <span class="border border-white/40 px-1 text-[10px] text-gray-200">${item.maturity}</span>
            <span class="text-gray-300">${item.duration}</span>
          </div>
          <p class="text-[11px] text-gray-300 mt-1 truncate">${item.genres.join(' • ')}</p>
        </div>
      `;
    }

    wrapper.addEventListener('click', (e) => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const act = actionBtn.getAttribute('data-action');
        if (act === 'play') openPlayer(item);
        else if (act === 'mylist') toggleMyList(item.id);
        else if (act === 'like') toggleLike(item.id);
        else if (act === 'info') openDetailModal(item);
        return;
      }
      openDetailModal(item);
    });

    return wrapper;
  }

  // ---------------- ROWS RENDERING ----------------
  function buildRowsForCurrentView() {
    const catalog = getCatalogForProfile();
    const profile = getActiveProfile();

    if (state.nav === 'tv') {
      const tv = catalog.filter((t) => t.type === 'series');
      return [
        { title: 'Popular TV Shows', items: tv.slice(0, 8) },
        { title: 'New & Returning in July 2021', items: tv.filter((t) => t.july2021Highlight || t.releaseYear === 2021) },
        { title: 'Bingeworthy Sci-Fi & Mystery', items: tv.filter((t) => t.genres.includes('Sci-Fi') || t.genres.includes('Mystery')) },
        { title: 'Critically Acclaimed Dramas', items: tv.filter((t) => t.genres.includes('Drama')) }
      ].filter((r) => r.items.length > 0);
    }

    if (state.nav === 'movies') {
      const movies = catalog.filter((t) => t.type === 'movie');
      return [
        { title: 'Popular Movies on Netflix', items: movies.slice(0, 8) },
        { title: 'July 2021 Movie Premieres', items: movies.filter((t) => t.july2021Highlight || t.releaseYear === 2021) },
        { title: 'Chilling Horror & Thrillers', items: movies.filter((t) => t.genres.includes('Horror') || t.genres.includes('Thriller')) },
        { title: 'Action-Packed Hits', items: movies.filter((t) => t.genres.includes('Action')) }
      ].filter((r) => r.items.length > 0);
    }

    if (state.nav === 'new') {
      return [
        { title: 'New on Netflix — July 2021', items: catalog.filter((t) => t.july2021Highlight) },
        { title: 'Top 10 in the U.S. Today', items: catalog.filter((t) => t.top10Rank).sort((a, b) => a.top10Rank - b.top10Rank), isTop10: true },
        { title: '2021 Releases', items: catalog.filter((t) => t.releaseYear === 2021) }
      ].filter((r) => r.items.length > 0);
    }

    if (state.nav === 'kids') {
      return [
        { title: 'Family & Kids Favorites', items: catalog },
        { title: 'Animated Adventures & Comedy', items: catalog.filter((t) => t.genres.includes('Comedy') || t.genres.includes('Kids')) }
      ].filter((r) => r.items.length > 0);
    }

    // Home view
    const continueItems = catalog.filter((t) => (state.continueProgress[t.id] ?? t.progress) > 0);
    const top10Items = catalog.filter((t) => t.top10Rank).sort((a, b) => a.top10Rank - b.top10Rank);
    const julyReleases = catalog.filter((t) => t.july2021Highlight);
    const originals = catalog.filter((t) => t.isOriginal);
    const myListItems = catalog.filter((t) => isInMyList(t.id));

    const rows = [];
    if (continueItems.length) {
      rows.push({ title: `Continue Watching for ${profile.name}`, items: continueItems, showProgress: true });
    }
    if (julyReleases.length) {
      rows.push({ title: 'Trending Now — July 2021', items: julyReleases });
    }
    if (top10Items.length) {
      rows.push({ title: 'Top 10 in the U.S. Today', items: top10Items, isTop10: true });
    }
    if (myListItems.length) {
      rows.push({ title: 'My List', items: myListItems });
    }
    rows.push({ title: 'Netflix Originals', items: originals.slice(0, 12), vertical: true });
    rows.push({ title: 'Sci-Fi & Supernatural', items: catalog.filter((t) => t.genres.includes('Sci-Fi') || t.genres.includes('Horror')) });
    rows.push({ title: 'Crime, Heists & Thrillers', items: catalog.filter((t) => t.genres.includes('Crime') || t.genres.includes('Thriller')) });
    rows.push({ title: 'Comedies & Feel-Good Picks', items: catalog.filter((t) => t.genres.includes('Comedy') || t.genres.includes('Drama')) });

    return rows.filter((r) => r.items.length > 0);
  }

  function renderRows() {
    const container = $('rows-container');
    container.innerHTML = '';
    const rows = buildRowsForCurrentView();

    rows.forEach((row) => {
      const section = document.createElement('div');
      section.className = 'relative group/row';

      const header = document.createElement('h2');
      header.className = 'text-base sm:text-xl font-bold text-[#e5e5e5] hover:text-white transition px-4 sm:px-8 lg:px-14 mb-2.5 flex items-center gap-2';
      header.innerHTML = `<span>${row.title}</span><span class="text-xs text-[#54b9c5] opacity-0 group-hover/row:opacity-100 transition-opacity font-semibold">Explore All ›</span>`;
      section.appendChild(header);

      const carouselWrapper = document.createElement('div');
      carouselWrapper.className = 'relative';

      const track = document.createElement('div');
      track.className = 'flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth px-4 sm:px-8 lg:px-14 py-3';

      row.items.forEach((item) => {
        track.appendChild(
          createCardElement(item, {
            vertical: Boolean(row.vertical),
            showProgress: Boolean(row.showProgress),
            top10Rank: row.isTop10 ? item.top10Rank : null
          })
        );
      });

      // Left / Right scroll buttons
      const leftBtn = document.createElement('button');
      leftBtn.setAttribute('aria-label', 'Scroll left');
      leftBtn.className = 'hidden md:flex opacity-0 group-hover/row:opacity-100 transition-opacity absolute left-0 top-3 bottom-3 w-12 bg-black/55 hover:bg-black/80 text-white items-center justify-center z-30 cursor-pointer rounded-r';
      leftBtn.innerHTML = '<svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/></svg>';
      leftBtn.addEventListener('click', () => {
        track.scrollBy({ left: -Math.max(400, track.clientWidth * 0.78), behavior: 'smooth' });
      });

      const rightBtn = document.createElement('button');
      rightBtn.setAttribute('aria-label', 'Scroll right');
      rightBtn.className = 'hidden md:flex opacity-0 group-hover/row:opacity-100 transition-opacity absolute right-0 top-3 bottom-3 w-12 bg-black/55 hover:bg-black/80 text-white items-center justify-center z-30 cursor-pointer rounded-l';
      rightBtn.innerHTML = '<svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>';
      rightBtn.addEventListener('click', () => {
        track.scrollBy({ left: Math.max(400, track.clientWidth * 0.78), behavior: 'smooth' });
      });

      carouselWrapper.appendChild(leftBtn);
      carouselWrapper.appendChild(track);
      carouselWrapper.appendChild(rightBtn);
      section.appendChild(carouselWrapper);
      container.appendChild(section);
    });
  }

  // ---------------- GRID VIEW (SEARCH / MY LIST / GENRE) ----------------
  function renderGrid(items, heading, emptyMsg) {
    const gridContainer = $('grid-container');
    const gridItems = $('grid-items');
    const gridEmpty = $('grid-empty');

    gridContainer.classList.remove('hidden');
    $('grid-heading').textContent = heading;
    $('grid-count').textContent = `${items.length} ${items.length === 1 ? 'title' : 'titles'}`;
    gridItems.innerHTML = '';

    if (items.length === 0) {
      gridEmpty.classList.remove('hidden');
      $('grid-empty-msg').textContent = emptyMsg;
    } else {
      gridEmpty.classList.add('hidden');
      items.forEach((item) => {
        const card = createCardElement(item, { vertical: false });
        card.classList.remove('w-52', 'sm:w-64', 'md:w-72');
        card.classList.add('w-full');
        gridItems.appendChild(card);
      });
    }
  }

  // ---------------- MAIN VIEW COORDINATOR ----------------
  function updateNavHighlight() {
    document.querySelectorAll('.nav-link').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      if (target === state.nav) {
        btn.classList.add('font-semibold', 'text-white');
        btn.classList.remove('text-[#e5e5e5]');
      } else {
        btn.classList.remove('font-semibold', 'text-white');
        btn.classList.add('text-[#e5e5e5]');
      }
    });

    const kidsBtn = $('kids-mode-btn');
    if (state.nav === 'kids') {
      kidsBtn.classList.add('font-bold', 'text-white');
    } else {
      kidsBtn.classList.remove('font-bold', 'text-white');
    }
  }

  function populateGenreSelect(baseItems) {
    const genreSet = new Set();
    baseItems.forEach((t) => t.genres.forEach((g) => genreSet.add(g)));
    const select = $('genre-filter-select');
    const current = state.genre;
    select.innerHTML = `<option value="all">Genres</option>` + Array.from(genreSet).sort().map((g) => `<option value="${g}">${g}</option>`).join('');
    select.value = genreSet.has(current) ? current : 'all';
    if (select.value !== current) state.genre = 'all';
  }

  function renderMainView() {
    updateNavHighlight();
    const query = state.searchQuery.trim().toLowerCase();
    const catalog = getCatalogForProfile();

    // 1. Search mode takes priority
    if (query.length > 0) {
      $('hero-section').classList.add('hidden');
      $('sub-header').classList.add('hidden');
      $('rows-container').classList.add('hidden');

      const matches = catalog.filter((t) => {
        const hay = `${t.title} ${t.genres.join(' ')} ${t.cast.join(' ')} ${t.tags.join(' ')} ${t.synopsis}`.toLowerCase();
        return hay.includes(query);
      });
      renderGrid(matches, `Results for "${state.searchQuery.trim()}"`, `Your search for "${state.searchQuery.trim()}" did not have any matches.`);
      return;
    }

    // 2. My List view
    if (state.nav === 'mylist') {
      $('hero-section').classList.add('hidden');
      $('sub-header').classList.add('hidden');
      $('rows-container').classList.add('hidden');

      const myItems = catalog.filter((t) => isInMyList(t.id));
      renderGrid(myItems, 'My List', 'You haven’t added any titles to your list yet. Click the + icon on any title to save it here.');
      return;
    }

    // 3. TV / Movies sub-header & genre filter
    const subHeader = $('sub-header');
    const genreWrap = $('genre-filter-wrapper');
    if (state.nav === 'tv' || state.nav === 'movies' || state.nav === 'new' || state.nav === 'kids') {
      subHeader.classList.remove('hidden');
      const labels = {
        tv: 'TV Shows',
        movies: 'Movies',
        new: 'New & Popular',
        kids: 'Netflix Kids'
      };
      $('sub-header-title').textContent = labels[state.nav];
      $('sub-header-subtitle').textContent = state.nav === 'new' ? 'July 2021 Premieres & Top 10' : '';

      if (state.nav === 'tv' || state.nav === 'movies') {
        genreWrap.classList.remove('hidden');
        const typeItems = catalog.filter((t) => t.type === (state.nav === 'tv' ? 'series' : 'movie'));
        populateGenreSelect(typeItems);

        if (state.genre !== 'all') {
          $('hero-section').classList.add('hidden');
          $('rows-container').classList.add('hidden');
          const filtered = typeItems.filter((t) => t.genres.includes(state.genre));
          $('grid-container').classList.remove('pt-24');
          $('grid-container').classList.add('pt-6');
          renderGrid(filtered, `${labels[state.nav]} • ${state.genre}`, 'No titles found for this genre.');
          return;
        }
      } else {
        genreWrap.classList.add('hidden');
      }
    } else {
      subHeader.classList.add('hidden');
    }

    // Reset grid container padding & hide grid
    $('grid-container').classList.add('hidden', 'pt-24');
    $('grid-container').classList.remove('pt-6');

    if (state.nav === 'new') {
      $('hero-section').classList.add('hidden');
      $('rows-container').classList.remove('hidden', '-mt-14', 'sm:-mt-20');
      $('rows-container').classList.add('pt-6');
    } else {
      $('rows-container').classList.remove('hidden', 'pt-6');
      $('rows-container').classList.add('-mt-14', 'sm:-mt-20');
      renderHero();
    }

    renderRows();
  }

  function refreshActiveViews() {
    renderMainView();
    if (activeModalTitle) {
      updateModalActionButtons(activeModalTitle);
    }
  }

  // ---------------- DETAIL MODAL ----------------
  function updateModalActionButtons(item) {
    const inList = isInMyList(item.id);
    const liked = isLiked(item.id);
    const myListBtn = $('modal-mylist-btn');
    const likeBtn = $('modal-like-btn');

    myListBtn.innerHTML = inList ? checkSvg('w-5 h-5') : plusSvg('w-5 h-5');
    myListBtn.title = inList ? 'Remove from My List' : 'Add to My List';
    likeBtn.innerHTML = thumbSvg('w-5 h-5', liked);
    likeBtn.classList.toggle('bg-white/20', liked);
  }

  function renderModalEpisodes(item, seasonKey) {
    const listEl = $('modal-episodes-list');
    const eps = (item.seasons && item.seasons[seasonKey]) || [];
    listEl.innerHTML = eps
      .map(
        (ep, idx) => `
        <button data-play-ep="${idx}" class="w-full text-left py-4 px-3 hover:bg-[#2a2a2a] rounded transition flex items-center gap-4 group cursor-pointer">
          <span class="text-xl font-medium text-gray-400 w-6 text-center flex-shrink-0">${ep.num}</span>
          <div class="relative w-32 sm:w-36 aspect-video rounded overflow-hidden bg-[#222] flex-shrink-0">
            <img src="${createCardDataUrl(item, false)}" alt="${ep.title}" class="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition" />
            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/35">
              <div class="w-9 h-9 rounded-full border border-white bg-black/60 flex items-center justify-center">
                <svg class="w-4 h-4 fill-white ml-0.5" viewBox="0 0 24 24"><path d="M6 4l15 8-15 8V4z"/></svg>
              </div>
            </div>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-2 mb-1">
              <h4 class="text-sm sm:text-base font-semibold text-white truncate">${ep.title}</h4>
              <span class="text-xs sm:text-sm text-gray-400 flex-shrink-0">${ep.runtime}</span>
            </div>
            <p class="text-xs sm:text-[13px] text-gray-400 line-clamp-2">${ep.desc}</p>
          </div>
        </button>
      `
      )
      .join('');

    listEl.querySelectorAll('[data-play-ep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const epIdx = Number(btn.getAttribute('data-play-ep'));
        openPlayer(item, seasonKey, epIdx);
      });
    });
  }

  function openDetailModal(item) {
    activeModalTitle = item;
    const modal = $('detail-modal');
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');

    $('modal-backdrop').src = createBackdropDataUrl(item);
    $('modal-backdrop').alt = item.title;
    $('modal-n-badge').style.display = item.isOriginal ? 'flex' : 'none';
    $('modal-type-label').textContent = item.type === 'series' ? 'SERIES' : 'FILM';
    $('modal-title').textContent = item.title;
    $('modal-synopsis').textContent = item.synopsis;
    $('modal-cast').textContent = item.cast.join(', ');
    $('modal-genres').textContent = item.genres.join(', ');
    $('modal-tags').textContent = item.tags.join(', ');

    $('modal-meta-row').innerHTML = `
      <span class="font-bold text-[#46d369]">${item.match}% Match</span>
      <span class="text-gray-300">${item.releaseYear}</span>
      <span class="border border-white/40 px-1.5 py-0.5 text-xs text-gray-200">${item.maturity}</span>
      <span class="text-gray-300">${item.duration}</span>
      <span class="border border-white/30 px-1.5 py-0.5 text-[11px] rounded-sm text-gray-300">${item.hd}</span>
    `;

    updateModalActionButtons(item);

    $('modal-play-btn').onclick = () => openPlayer(item);
    $('modal-mylist-btn').onclick = () => toggleMyList(item.id);
    $('modal-like-btn').onclick = () => toggleLike(item.id);

    // Episodes
    const epSection = $('modal-episodes-section');
    const seasonSelect = $('modal-season-select');
    if (item.type === 'series' && item.seasons) {
      epSection.classList.remove('hidden');
      const seasonKeys = Object.keys(item.seasons);
      seasonSelect.innerHTML = seasonKeys.map((k) => `<option value="${k}">Season ${k}</option>`).join('');
      renderModalEpisodes(item, seasonKeys[0]);
      seasonSelect.onchange = () => renderModalEpisodes(item, seasonSelect.value);
    } else {
      epSection.classList.add('hidden');
    }

    // More Like This
    const similar = TITLES.filter(
      (t) => t.id !== item.id && t.genres.some((g) => item.genres.includes(g))
    ).slice(0, 6);

    const simGrid = $('modal-similar-grid');
    simGrid.innerHTML = similar
      .map(
        (s) => `
        <div data-similar-id="${s.id}" class="bg-[#2f2f2f] hover:bg-[#383838] rounded overflow-hidden cursor-pointer transition group flex flex-col">
          <div class="relative aspect-video bg-[#1a1a1a]">
            <img src="${createCardDataUrl(s, false)}" alt="${s.title}" class="w-full h-full object-cover" />
            <span class="absolute top-2 right-2 text-[11px] font-semibold bg-black/70 px-1.5 py-0.5 rounded text-gray-200">${s.duration}</span>
          </div>
          <div class="p-3.5 flex-1 flex flex-col">
            <div class="flex items-center justify-between gap-2 mb-2">
              <div class="flex items-center gap-2 text-xs font-semibold">
                <span class="text-[#46d369]">${s.match}% Match</span>
                <span class="border border-white/40 px-1 text-[10px] text-gray-200">${s.maturity}</span>
                <span class="text-gray-400">${s.releaseYear}</span>
              </div>
            </div>
            <p class="text-xs text-gray-300 line-clamp-3 leading-relaxed">${s.synopsis}</p>
          </div>
        </div>
      `
      )
      .join('');

    simGrid.querySelectorAll('[data-similar-id]').forEach((card) => {
      card.addEventListener('click', () => {
        const nextItem = TITLES.find((t) => t.id === card.getAttribute('data-similar-id'));
        if (nextItem) {
          modal.scrollTop = 0;
          openDetailModal(nextItem);
        }
      });
    });
  }

  function closeDetailModal() {
    $('detail-modal').classList.add('hidden');
    activeModalTitle = null;
    if (!playerState.isOpen) {
      document.body.classList.remove('overflow-hidden');
    }
  }

  // ---------------- SIMULATED VIDEO PLAYER ----------------
  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function startPlayerCanvasAnimation(item) {
    const canvas = $('player-canvas');
    const ctx = canvas.getContext('2d');
    const [c1, c2, accent] = item.palette || ['#1a1a2e', '#050505', '#E50914'];

    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: (i % 3) + 1.2,
      speed: 0.0004 + (i % 5) * 0.00025
    }));

    function draw(ts) {
      if (!playerState.isOpen) return;
      if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
      }
      const w = canvas.width;
      const h = canvas.height;
      const t = ts * 0.001;

      const grad = ctx.createRadialGradient(
        w * (0.5 + 0.08 * Math.sin(t * 0.4)),
        h * (0.45 + 0.06 * Math.cos(t * 0.3)),
        20,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.75
      );
      grad.addColorStop(0, c1);
      grad.addColorStop(0.55, c2);
      grad.addColorStop(1, '#000000');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      particles.forEach((p) => {
        if (playerState.isPlaying) {
          p.y -= p.speed;
          if (p.y < 0) p.y = 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.globalAlpha = 0.25;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      playerState.animId = requestAnimationFrame(draw);
    }

    cancelAnimationFrame(playerState.animId);
    playerState.animId = requestAnimationFrame(draw);
  }

  function syncPlayerUI() {
    const pct = Math.min(100, Math.round((playerState.currentSec / playerState.totalSec) * 100));
    $('player-seek').value = pct;
    $('player-time').textContent = `${formatTime(playerState.currentSec)} / ${formatTime(playerState.totalSec)}`;

    $('player-play-icon').classList.toggle('hidden', playerState.isPlaying);
    $('player-pause-icon').classList.toggle('hidden', !playerState.isPlaying);
    $('player-status-text').textContent = playerState.isPlaying ? 'Now Playing' : 'Paused';

    // Show Skip Intro between 10s and 95s
    const showSkip = playerState.currentSec >= 10 && playerState.currentSec <= 95;
    $('player-skip-intro-btn').classList.toggle('hidden', !showSkip);
  }

  function openPlayer(item, seasonKey = null, epIdx = 0) {
    playerState.isOpen = true;
    playerState.isPlaying = true;
    playerState.titleObj = item;

    let epLabel = item.type === 'series' ? 'Season 1 • Episode 1' : `${item.releaseYear} • ${item.duration}`;
    let hasNextEp = false;

    if (item.type === 'series' && item.seasons) {
      const keys = Object.keys(item.seasons);
      const sKey = seasonKey || keys[0];
      const eps = item.seasons[sKey] || [];
      const ep = eps[epIdx] || eps[0];
      playerState.seasonNum = sKey;
      playerState.epIndex = epIdx;
      if (ep) {
        epLabel = `S${sKey}:E${ep.num} "${ep.title}"`;
        hasNextEp = epIdx + 1 < eps.length;
      }
    }

    playerState.episodeLabel = epLabel;
    playerState.totalSec = item.type === 'movie' ? 6480 : 2880;
    playerState.currentSec = 22;

    $('player-title').textContent = item.title;
    $('player-subtitle').textContent = epLabel;
    $('player-stage-title').textContent = item.title;
    $('player-stage-ep').textContent = epLabel;
    $('player-next-ep-btn').classList.toggle('hidden', !hasNextEp);

    $('player-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    syncPlayerUI();
    startPlayerCanvasAnimation(item);

    clearInterval(playerState.timerId);
    playerState.timerId = setInterval(() => {
      if (playerState.isPlaying && playerState.isOpen) {
        playerState.currentSec = Math.min(playerState.totalSec, playerState.currentSec + 1);
        syncPlayerUI();
      }
    }, 1000);
  }

  function closePlayer() {
    if (playerState.titleObj) {
      const pct = Math.max(8, Math.round((playerState.currentSec / playerState.totalSec) * 100));
      state.continueProgress[playerState.titleObj.id] = Math.min(95, pct);
      saveState();
      renderMainView();
    }
    playerState.isOpen = false;
    clearInterval(playerState.timerId);
    cancelAnimationFrame(playerState.animId);
    $('player-modal').classList.add('hidden');
    if (!activeModalTitle) {
      document.body.classList.remove('overflow-hidden');
    }
  }

  // ---------------- ICON HELPERS ----------------
  function plusSvg(cls) {
    return `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>`;
  }

  function checkSvg(cls) {
    return `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`;
  }

  function thumbSvg(cls, filled) {
    return `<svg class="${cls}" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/></svg>`;
  }

  function chevronDownSvg(cls) {
    return `<svg class="${cls}" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>`;
  }

  // ---------------- EVENT BINDINGS ----------------
  function bindEvents() {
    // Scroll header background transition
    window.addEventListener('scroll', () => {
      const navbar = $('navbar');
      if (window.scrollY > 36) {
        navbar.classList.add('navbar-solid');
        navbar.classList.remove('navbar-gradient');
      } else {
        navbar.classList.remove('navbar-solid');
        navbar.classList.add('navbar-gradient');
      }
    });

    // Brand logo -> Home
    $('brand-logo-btn').addEventListener('click', () => {
      state.nav = getActiveProfile().isKids ? 'kids' : 'home';
      state.genre = 'all';
      state.searchQuery = '';
      $('search-input').value = '';
      $('search-input-box').classList.add('hidden');
      $('search-input-box').classList.remove('flex');
      $('search-toggle-btn').classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderMainView();
    });

    // Desktop & Mobile nav links
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.nav = btn.getAttribute('data-nav');
        state.genre = 'all';
        state.heroIndex = 0;
        $('mobile-browse-menu').classList.add('hidden');
        $('mobile-browse-label').textContent = btn.textContent.trim().replace(/\d+$/, '').trim();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderMainView();
      });
    });

    $('kids-mode-btn').addEventListener('click', () => {
      state.nav = state.nav === 'kids' ? 'home' : 'kids';
      state.genre = 'all';
      state.heroIndex = 0;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      renderMainView();
    });

    // Mobile browse dropdown
    $('mobile-browse-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      $('mobile-browse-menu').classList.toggle('hidden');
    });

    // Genre select
    $('genre-filter-select').addEventListener('change', (e) => {
      state.genre = e.target.value;
      renderMainView();
    });

    // Search toggle & live filtering
    $('search-toggle-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      $('search-toggle-btn').classList.add('hidden');
      $('search-input-box').classList.remove('hidden');
      $('search-input-box').classList.add('flex');
      $('search-input').focus();
    });

    $('search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      $('search-clear-btn').classList.toggle('hidden', state.searchQuery.length === 0);
      renderMainView();
    });

    $('search-clear-btn').addEventListener('click', () => {
      state.searchQuery = '';
      $('search-input').value = '';
      $('search-clear-btn').classList.add('hidden');
      renderMainView();
      $('search-input').focus();
    });

    $('grid-reset-btn').addEventListener('click', () => {
      state.nav = getActiveProfile().isKids ? 'kids' : 'home';
      state.genre = 'all';
      state.searchQuery = '';
      $('search-input').value = '';
      renderMainView();
    });

    // Hero controls
    $('hero-next-btn').addEventListener('click', () => {
      state.heroIndex += 1;
      renderHero();
    });

    $('hero-mute-btn').addEventListener('click', () => {
      state.isMuted = !state.isMuted;
      $('hero-mute-icon').innerHTML = state.isMuted
        ? '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5z"/><path stroke-linecap="round" stroke-linejoin="round" d="M23 9l-6 6M17 9l6 6"/>'
        : '<path stroke-linecap="round" stroke-linejoin="round" d="M11 5L6 9H2v6h4l5 4V5zm4.54 3.46a5 5 0 010 7.07m2.83-9.9a9 9 0 010 12.73"/>';
      showToast(state.isMuted ? 'Preview audio muted' : 'Preview audio unmuted');
    });

    // Notifications dropdown
    $('notif-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      $('profile-dropdown').classList.add('hidden');
      $('notif-dropdown').classList.toggle('hidden');
    });

    // Profile dropdown
    $('profile-menu-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      $('notif-dropdown').classList.add('hidden');
      $('profile-dropdown').classList.toggle('hidden');
    });

    $('open-profile-gate-btn').addEventListener('click', () => {
      $('profile-dropdown').classList.add('hidden');
      $('profile-gate').classList.remove('hidden');
    });

    $('profile-gate-close-btn').addEventListener('click', () => {
      $('profile-gate').classList.add('hidden');
    });

    // Landing Page (Sign Out preview)
    $('open-landing-btn').addEventListener('click', () => {
      $('profile-dropdown').classList.add('hidden');
      $('landing-bg').style.backgroundImage = `url("${createBackdropDataUrl(TITLES[0])}")`;
      $('landing-overlay').classList.remove('hidden');
    });

    $('landing-signin-btn').addEventListener('click', () => {
      $('landing-overlay').classList.add('hidden');
      $('profile-gate').classList.remove('hidden');
    });

    $('landing-form').addEventListener('submit', (e) => {
      e.preventDefault();
      $('landing-overlay').classList.add('hidden');
      $('profile-gate').classList.remove('hidden');
    });

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#notif-dropdown') && !e.target.closest('#notif-btn')) {
        $('notif-dropdown').classList.add('hidden');
      }
      if (!e.target.closest('#profile-dropdown') && !e.target.closest('#profile-menu-btn')) {
        $('profile-dropdown').classList.add('hidden');
      }
      if (!e.target.closest('#mobile-browse-menu') && !e.target.closest('#mobile-browse-btn')) {
        $('mobile-browse-menu').classList.add('hidden');
      }
      if (!e.target.closest('#search-wrapper') && state.searchQuery === '') {
        $('search-input-box').classList.add('hidden');
        $('search-input-box').classList.remove('flex');
        $('search-toggle-btn').classList.remove('hidden');
      }
    });

    // Detail modal close
    $('detail-close-btn').addEventListener('click', closeDetailModal);
    $('detail-modal').addEventListener('click', (e) => {
      if (e.target === $('detail-modal')) closeDetailModal();
    });

    // Player controls
    $('player-back-btn').addEventListener('click', closePlayer);
    $('player-playpause-btn').addEventListener('click', () => {
      playerState.isPlaying = !playerState.isPlaying;
      syncPlayerUI();
    });
    $('player-rw-btn').addEventListener('click', () => {
      playerState.currentSec = Math.max(0, playerState.currentSec - 10);
      syncPlayerUI();
    });
    $('player-ff-btn').addEventListener('click', () => {
      playerState.currentSec = Math.min(playerState.totalSec, playerState.currentSec + 10);
      syncPlayerUI();
    });
    $('player-seek').addEventListener('input', (e) => {
      const pct = Number(e.target.value);
      playerState.currentSec = Math.round((pct / 100) * playerState.totalSec);
      syncPlayerUI();
    });
    $('player-skip-intro-btn').addEventListener('click', () => {
      playerState.currentSec = 98;
      syncPlayerUI();
      showToast('Intro skipped');
    });
    $('player-next-ep-btn').addEventListener('click', () => {
      if (playerState.titleObj && playerState.seasonNum) {
        openPlayer(playerState.titleObj, playerState.seasonNum, playerState.epIndex + 1);
      }
    });
    $('player-fullscreen-btn').addEventListener('click', () => {
      const el = $('player-modal');
      if (!document.fullscreenElement) {
        el.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });

    // Escape key handler
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (playerState.isOpen) closePlayer();
        else if (activeModalTitle) closeDetailModal();
        else if (!$('profile-gate').classList.contains('hidden')) $('profile-gate').classList.add('hidden');
      }
    });
  }

  // ---------------- INIT ----------------
  function init() {
    renderProfileUI();
    renderNotifications();
    renderMainView();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
