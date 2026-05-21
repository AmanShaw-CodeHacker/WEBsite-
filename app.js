/* ═══════════════════════════════════════════
   ETHEREAL VOYAGER — APPLICATION LOGIC
   ═══════════════════════════════════════════ */

'use strict';

// ── DATA ────────────────────────────────────
const DATA = {
  experiences: [
    {
      id: 'serengeti',
      title: 'Serengeti Horizon Expedition',
      category: 'Nature & Wildlife',
      match: '98% Match',
      img: 'assets/images/serengeti_card_1779358499182.png',
      rating: 4.9,
      duration: '8 Days',
      price: '$2,840',
      tags: ['adventure','nature'],
      desc: 'Witness the Great Migration from a private mobile camp. Our AI times your arrival for the river crossings and peak wildlife drama.',
    },
    {
      id: 'marrakech',
      title: 'Marrakech Riad Soul Session',
      category: 'Cultural Heritage',
      match: '94% Match',
      img: 'assets/images/marrakech_card_1779358515415.png',
      rating: 4.8,
      duration: '5 Days',
      price: '$1,490',
      tags: ['culture'],
      desc: 'Immerse in Medina life. Private riad stay, master artisan workshops, and secret souks navigated by AI-curated local guides.',
    },
    {
      id: 'japan',
      title: 'Sakura & Silence — Kyoto Ryokan',
      category: 'Zen Immersion',
      match: '91% Match',
      img: 'assets/images/japan_destination_1779358596525.png',
      rating: 4.9,
      duration: '7 Days',
      price: '$3,200',
      tags: ['culture','nature'],
      desc: 'Cherry blossom season, kaiseki dinners, and meditation mornings. Our AI finds the exact peak bloom window for you.',
    },
    {
      id: 'iceland',
      title: 'Aurora & Volcanic Wilderness',
      category: 'Arctic Adventure',
      match: '89% Match',
      img: 'assets/images/iceland_destination_1779358613547.png',
      rating: 4.7,
      duration: '6 Days',
      price: '$2,100',
      tags: ['adventure','nature'],
      desc: 'Glacier walks, geothermal baths, and AI-predicted optimal aurora viewing windows. Pure elemental magic.',
    },
  ],

  destinations: [
    { id: 'bali', name: 'Ubud, Bali', country: 'Indonesia', img: 'assets/images/bali_destination_1779358558069.png', tags: ['nature','culture','beach'], score: '98', travelers: '1.2K', season: 'Apr–Oct', desc: 'Terraced rice fields, ancient temples, and healing wellness retreats nestled in the volcanic highlands of Bali.' },
    { id: 'santorini', name: 'Santorini', country: 'Greece', img: 'assets/images/santorini_destination_1779358578455.png', tags: ['beach','culture'], score: '97', travelers: '2.1K', season: 'May–Sep', desc: 'Iconic caldera sunsets, cave hotels, and Aegean seafood on the world\'s most dramatic volcanic island.' },
    { id: 'japan-d', name: 'Kyoto', country: 'Japan', img: 'assets/images/japan_destination_1779358596525.png', tags: ['culture'], score: '96', travelers: '980', season: 'Mar–May', desc: 'Ancient temples, zen gardens, geisha districts, and the world\'s most refined culinary culture.' },
    { id: 'iceland-d', name: 'Reykjavik', country: 'Iceland', img: 'assets/images/iceland_destination_1779358613547.png', tags: ['adventure','nature'], score: '95', travelers: '750', season: 'Sep–Mar', desc: 'Land of fire and ice — geysers, glaciers, volcanoes, and the spectacular northern lights.' },
    { id: 'krabi-d', name: 'Krabi', country: 'Thailand', img: 'assets/images/krabi_trending_1779358531603.png', tags: ['beach','adventure'], score: '93', travelers: '1.5K', season: 'Nov–Apr', desc: 'Limestone karst emerges from crystal waters. Secret coves, world-class rock climbing, and pristine coral reefs.' },
    { id: 'marrakech-d', name: 'Marrakech', country: 'Morocco', img: 'assets/images/marrakech_card_1779358515415.png', tags: ['culture'], score: '91', travelers: '830', season: 'Mar–May', desc: 'A labyrinth of spice markets, ornate riads, and the ancient medina where tradition meets modernity.' },
  ],

  matches: [
    { id: 'm1', name: 'Aria Nakamura', loc: 'Tokyo, Japan', score: 96, emoji: '🌸', tags: ['Zen Seeker','Foodie','Photography'], online: true, trips: 34 },
    { id: 'm2', name: 'Luca Ferretti', loc: 'Milan, Italy', score: 93, emoji: '🎨', tags: ['Architecture','Culture','Wine'], online: false, trips: 21 },
    { id: 'm3', name: 'Zara Al-Hassan', loc: 'Dubai, UAE', score: 91, emoji: '🌍', tags: ['Adventure','Luxury','Diving'], online: true, trips: 58 },
    { id: 'm4', name: 'Ethan Brooks', loc: 'Portland, USA', score: 88, emoji: '🏔️', tags: ['Hiking','Budget','Nature'], online: true, trips: 17 },
    { id: 'm5', name: 'Sofia Reyes', loc: 'Barcelona, Spain', score: 85, emoji: '💃', tags: ['Nightlife','Beach','Foodie'], online: false, trips: 29 },
    { id: 'm6', name: 'Kai Watanabe', loc: 'Osaka, Japan', score: 82, emoji: '🎋', tags: ['Solo Travel','Minimalist','Art'], online: true, trips: 44 },
  ],

  memories: [
    { id: 'mem1', title: 'Dawn Over the Serengeti', date: 'March 2026', img: 'assets/images/serengeti_card_1779358499182.png', excerpt: 'The AI wove together 847 photos and 14 voice memos into a cinematic chapter of our lives...' },
    { id: 'mem2', title: 'Lost in the Medina', date: 'January 2026', img: 'assets/images/marrakech_card_1779358515415.png', excerpt: 'Spice-stained afternoons and lantern-lit evenings — a memory capsule that smells like cumin...' },
    { id: 'mem3', title: 'Sakura & Silence', date: 'April 2025', img: 'assets/images/japan_destination_1779358596525.png', excerpt: 'Seven days of cherry blossoms, temple bells, and whispered stories from a thousand-year-old city...' },
    { id: 'mem4', title: 'Fire Meets Ice', date: 'December 2025', img: 'assets/images/iceland_destination_1779358613547.png', excerpt: 'Standing under dancing aurora ribbons while geothermal steam rose around us — pure elemental magic...' },
    { id: 'mem5', title: 'Blue Domes & Bronze Skin', date: 'June 2025', img: 'assets/images/santorini_destination_1779358578455.png', excerpt: 'Caldera sunsets that turned the world gold, and wine that tasted like the Aegean breeze...' },
    { id: 'mem6', title: 'Bali\'s Hidden Terraces', date: 'August 2025', img: 'assets/images/bali_destination_1779358558069.png', excerpt: 'Rising mist over emerald steps, the smell of incense, and the sound of distant gamelan...' },
  ],

  testimonials: [
    { name: 'Isabella K.', trip: 'Safari · Serengeti, Tanzania', text: '"Ethereal Voyager\'s AI didn\'t just plan my trip — it understood my soul. Every morning I woke up and the day was already perfectly arranged. The memory capsule made me cry tears of joy."', stars: 5, init: 'IK' },
    { name: 'Marcus T.', trip: 'Cultural · Japan & South Korea', text: '"I told the AI I wanted to feel \'ancient and modern at once\'. It built a 10-day itinerary that alternated between 12th century temples and neon-lit arcades. Perfection."', stars: 5, init: 'MT' },
    { name: 'Priya S.', trip: 'Beach · Maldives & Bali', text: '"The traveler matching feature connected me with two incredible solo female travelers. We became lifelong friends. The AI knew we were compatible before we did."', stars: 5, init: 'PS' },
    { name: 'David L.', trip: 'Adventure · Patagonia', text: '"Real-time insights literally saved our hike. The AI detected a weather pattern shift and rerouted us 3 hours before a dangerous storm hit. We were safe, grateful, and in awe."', stars: 5, init: 'DL' },
    { name: 'Yumi O.', trip: 'Wellness · Bali & Sri Lanka', text: '"My personalized wellness itinerary had morning yoga, sound healing, and ayurvedic meals. The AI knew I needed silence as much as adventure. Pure restoration."', stars: 5, init: 'YO' },
  ],

  notifications: [
    { icon: '✦', text: 'Your Kyoto itinerary has been optimized. Cherry blossom peak detected!', time: '2 min ago', unread: true },
    { icon: '🤝', text: 'New match! Aria Nakamura shares 96% travel compatibility with you.', time: '18 min ago', unread: true },
    { icon: '📡', text: 'Live update: Best tidal window for Maya Bay opens tomorrow at 6:40 AM.', time: '1 hour ago', unread: true },
    { icon: '✨', text: 'Your Serengeti memory capsule is ready. 847 photos curated into 1 story.', time: '3 hours ago', unread: false },
    { icon: '🌍', text: 'Safety score for Marrakech updated: 9.2/10. Great time to visit!', time: '5 hours ago', unread: false },
  ],

  searchIndex: [
    { name: 'Bali, Indonesia', type: 'Destination', icon: '🌴', id: 'bali' },
    { name: 'Santorini, Greece', type: 'Destination', icon: '🏛️', id: 'santorini' },
    { name: 'Kyoto, Japan', type: 'Destination', icon: '🌸', id: 'japan-d' },
    { name: 'Iceland Aurora Tour', type: 'Experience', icon: '🌌', id: 'iceland' },
    { name: 'Serengeti Safari', type: 'Experience', icon: '🦁', id: 'serengeti' },
    { name: 'Marrakech Riad Stay', type: 'Experience', icon: '🕌', id: 'marrakech' },
    { name: 'Krabi Hidden Shores', type: 'Trending', icon: '🏝️', id: 'krabi-d' },
    { name: 'AI Itinerary Builder', type: 'Feature', icon: '🧠', id: 'itineraries' },
    { name: 'Traveler Matching', type: 'Feature', icon: '🤝', id: 'matches' },
    { name: 'Memory Capsules', type: 'Feature', icon: '✨', id: 'memories' },
  ],

  aiResponses: {
    greeting: ["Hello, explorer! 🌍 Where shall we dream today?", "Welcome back, adventurer! ✦ I\'ve found 3 new destinations based on your profile.", "Ah, you\'re back! I\'ve been analyzing 50,000 reviews since your last visit. Ready to explore?"],
    kyoto: "🌸 Kyoto is stunning in spring (Mar–May) for sakura season. I\'d recommend 7 days: Arashiyama bamboo forest, Fushimi Inari at dawn, and a traditional ryokan stay. Your compatibility score with Kyoto: 94%. Want me to build a full itinerary?",
    bali: "🌴 Bali is calling! Best months: April–October for dry weather. I\'d suggest splitting time between Ubud (culture & rice terraces) and Seminyak (beach & sunsets). Solo or joining a matched traveler group? I have 4 compatible matches heading there!",
    iceland: "🌌 Iceland is magical Sep–March for northern lights. I\'ll monitor aurora forecasts daily and alert you to optimal viewing windows. Shall I add the Golden Circle, glacier hiking, and a Blue Lagoon soak to your itinerary?",
    safari: "🦁 Safari planning is where I shine. I analyze rainfall patterns, wildebeest migration data, and crowd density to find your perfect window. The Great Migration river crossings peak July–September. Budget: $3,000–8,000 for 8 days. Interested?",
    default: ["Fascinating choice! Let me analyze the best options for you across 186 countries...", "Great question! Based on 2.4 million traveler reviews and real-time data, here\'s what I recommend...", "I\'m searching our global database for hidden gems that match your travel DNA... ✦", "Brilliant! Your travel profile suggests you\'d love this destination. Let me curate a perfect itinerary..."],
  },

  itineraryTemplates: {
    adventure: { activities: ['Mountain hike at sunrise','Rock climbing session','Zip-line through valley','White-water rafting','Summit camp overnight'] },
    cultural: { activities: ['Temple & shrine morning tour','Local cooking class','Artisan workshop visit','Museum of history','Traditional performance evening'] },
    relaxation: { activities: ['Sunrise beach meditation','Spa & thermal pools','Sunset sail cruise','Rooftop yoga session','Sound healing ceremony'] },
    foodie: { activities: ['Street food market tour','Michelin-starred dinner','Farm-to-table cooking','Wine & cheese tasting','Night market exploration'] },
    luxury: { activities: ['Private villa breakfast','Helicopter scenic tour','VIP wellness retreat','Private dining experience','Exclusive cultural access'] },
    budget: { activities: ['Free museum morning','Local market breakfast','Hiking & nature walk','Budget local restaurant','Night market evening'] },
  },
};

// ── STATE ────────────────────────────────────
const state = {
  activeFilter: 'all',
  connectedMatches: new Set(),
  savedExperiences: new Set(),
  currentTestimonial: 0,
  chatOpen: false,
  chatHistory: [],
  notifOpen: false,
  selectedMood: 'culture',
  selectedStyles: new Set(['cultural']),
  budgetValue: 250,
  testimonialTimer: null,
};

// ── HELPERS ──────────────────────────────────
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const delay = ms => new Promise(r => setTimeout(r, ms));

function randomBetween(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function stars(n) { return '★'.repeat(n) + '☆'.repeat(5 - n); }

// ── RENDER FUNCTIONS ─────────────────────────

function renderCuratedCards() {
  const grid = $('#curatedGrid');
  if (!grid) return;
  grid.innerHTML = DATA.experiences.map((e, i) => `
    <div class="exp-card animate-on-scroll" style="animation-delay:${i * 80}ms" data-id="${e.id}" role="button" tabindex="0" aria-label="View ${e.title}">
      <div class="exp-card-img-wrap">
        <img src="${e.img}" alt="${e.title}" class="exp-card-img" loading="lazy" />
        <div class="exp-card-badge">${e.match}</div>
        <div class="exp-card-category">${e.category}</div>
      </div>
      <div class="exp-card-body">
        <h3 class="exp-card-title">${e.title}</h3>
        <div class="exp-card-meta">
          <span>⏱ ${e.duration}</span>
          <span>⭐ ${e.rating}</span>
          <span>💵 ${e.price}</span>
        </div>
        <div class="exp-card-actions">
          <button class="card-action-btn book" data-id="${e.id}">Book Experience</button>
          <button class="card-action-btn save" data-id="${e.id}" id="save-${e.id}">♡ Save</button>
        </div>
      </div>
    </div>
  `).join('');

  grid.addEventListener('click', e => {
    const saveBtn = e.target.closest('.save');
    if (saveBtn) { handleSave(saveBtn); return; }
    const card = e.target.closest('.exp-card');
    if (card) openDestModal(card.dataset.id);
  });
}

function renderDestinations(filter = 'all') {
  const grid = $('#destGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? DATA.destinations : DATA.destinations.filter(d => d.tags.includes(filter));
  grid.innerHTML = filtered.map((d, i) => `
    <div class="dest-card animate-on-scroll" style="animation-delay:${i * 80}ms" data-id="${d.id}" role="button" tabindex="0" aria-label="Explore ${d.name}">
      <img src="${d.img}" alt="${d.name}" loading="lazy" />
      <div class="dest-card-overlay"></div>
      <div class="dest-card-info">
        <div class="dest-card-country">${d.country}</div>
        <div class="dest-card-name">${d.name}</div>
        <div class="dest-card-meta">
          <span>👥 ${d.travelers} explorers</span>
          <span class="dest-card-score">AI ${d.score}</span>
        </div>
      </div>
      <button class="dest-card-explore-btn">✦ Explore</button>
    </div>
  `).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.dest-card');
    if (card) openDestModal(card.dataset.id);
  });

  // Re-observe for scroll animations
  observeAnimations();
}

function renderMatches() {
  const grid = $('#matchesGrid');
  if (!grid) return;
  grid.innerHTML = DATA.matches.map((m, i) => `
    <div class="match-card animate-on-scroll" style="animation-delay:${i * 80}ms" id="match-card-${m.id}">
      <div class="match-avatar">
        <span>${m.emoji}</span>
        ${m.online ? '<div class="match-online"></div>' : ''}
      </div>
      <div class="match-name">${m.name}</div>
      <div class="match-loc">📍 ${m.loc} · ${m.trips} trips</div>
      <div class="match-score-wrap">
        <div class="match-score-label">Compatibility Score</div>
        <div class="match-score-bar">
          <div class="match-score-fill" style="width:0%" data-width="${m.score}%"></div>
        </div>
        <div class="match-score-num">${m.score}% match</div>
      </div>
      <div class="match-tags">
        ${m.tags.map(t => `<span class="match-tag">${t}</span>`).join('')}
      </div>
      <button class="match-connect-btn" data-id="${m.id}" id="connect-${m.id}">
        Connect →
      </button>
    </div>
  `).join('');

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.match-connect-btn');
    if (btn) handleConnect(btn);
  });

  // Animate score bars when visible
  setTimeout(() => {
    $$('.match-score-fill').forEach(bar => {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            bar.style.width = bar.dataset.width;
            observer.unobserve(bar);
          }
        });
      }, { threshold: 0.5 });
      observer.observe(bar);
    });
  }, 100);
}

function renderMemories() {
  const grid = $('#memoriesGrid');
  if (!grid) return;
  grid.innerHTML = DATA.memories.map((m, i) => `
    <div class="memory-card animate-on-scroll" style="animation-delay:${i * 80}ms">
      <div class="memory-img-wrap">
        <img src="${m.img}" alt="${m.title}" class="memory-img" loading="lazy" />
        <div class="memory-ai-badge">AI GENERATED</div>
      </div>
      <div class="memory-body">
        <div class="memory-title">${m.title}</div>
        <div class="memory-date">📅 ${m.date}</div>
        <div class="memory-excerpt">${m.excerpt}</div>
      </div>
      <div class="memory-actions">
        <button class="memory-action">▶ Replay</button>
        <button class="memory-action">↗ Share</button>
        <button class="memory-action">⬇ Download</button>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
  const carousel = $('#testimonialsCarousel');
  const dotsWrap = $('#carouselDots');
  if (!carousel) return;

  carousel.innerHTML = DATA.testimonials.map((t, i) => `
    <div class="testimonial-card ${i === 0 ? 'active' : ''}" data-index="${i}">
      <div class="testimonial-stars">${stars(t.stars)}</div>
      <p class="testimonial-text">${t.text}</p>
      <div class="testimonial-author">
        <div class="testimonial-avatar">${t.init}</div>
        <div>
          <div class="testimonial-author-name">${t.name}</div>
          <div class="testimonial-author-trip">✈ ${t.trip}</div>
        </div>
      </div>
    </div>
  `).join('');

  dotsWrap.innerHTML = DATA.testimonials.map((_, i) => `
    <button class="carousel-dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Testimonial ${i + 1}"></button>
  `).join('');

  dotsWrap.addEventListener('click', e => {
    const dot = e.target.closest('.carousel-dot');
    if (dot) goToTestimonial(+dot.dataset.index);
  });

  startTestimonialTimer();
}

function goToTestimonial(index) {
  state.currentTestimonial = index;
  const carousel = $('#testimonialsCarousel');
  const cards = $$('.testimonial-card', carousel);
  const dots = $$('.carousel-dot');

  const scrollTarget = cards[index];
  if (scrollTarget) {
    carousel.scrollTo({ left: scrollTarget.offsetLeft - 32, behavior: 'smooth' });
  }

  cards.forEach((c, i) => c.classList.toggle('active', i === index));
  dots.forEach((d, i) => d.classList.toggle('active', i === index));
}

function startTestimonialTimer() {
  if (state.testimonialTimer) clearInterval(state.testimonialTimer);
  state.testimonialTimer = setInterval(() => {
    const next = (state.currentTestimonial + 1) % DATA.testimonials.length;
    goToTestimonial(next);
  }, 5000);
}

function renderNotifications() {
  const list = $('#notifList');
  if (!list) return;
  list.innerHTML = DATA.notifications.map((n, i) => `
    <div class="notif-item ${n.unread ? 'notif-unread' : ''}" data-index="${i}">
      <div class="notif-item-icon">${n.icon}</div>
      <div>
        <div class="notif-item-text">${n.text}</div>
        <div class="notif-item-time">${n.time}</div>
      </div>
    </div>
  `).join('');
}

// ── DESTINATION MODAL ─────────────────────────
function openDestModal(id) {
  const dest = [...DATA.destinations, ...DATA.experiences].find(d => d.id === id);
  if (!dest) return;

  const content = $('#destModalContent');
  const modal = $('#destModal');
  if (!content || !modal) return;

  content.innerHTML = `
    <img src="${dest.img}" alt="${dest.name || dest.title}" class="dest-modal-img" />
    <div class="dest-modal-body">
      <div class="dest-modal-country">${dest.country || dest.category || 'DESTINATION'}</div>
      <div class="dest-modal-name">${dest.name || dest.title}</div>
      <p class="dest-modal-desc">${dest.desc || 'An extraordinary destination curated by our AI for the modern explorer.'}</p>
      <div class="dest-modal-stats">
        <div class="dest-modal-stat">
          <div class="dest-modal-stat-num">${dest.score || dest.rating || '98'}</div>
          <div class="dest-modal-stat-label">AI Score</div>
        </div>
        <div class="dest-modal-stat">
          <div class="dest-modal-stat-num">${dest.travelers || dest.duration || '2.1K'}</div>
          <div class="dest-modal-stat-label">Explorers</div>
        </div>
        <div class="dest-modal-stat">
          <div class="dest-modal-stat-num">${dest.season || 'Year-round'}</div>
          <div class="dest-modal-stat-label">Best Season</div>
        </div>
      </div>
      <div class="dest-modal-actions">
        <button class="btn-primary" id="modalBookBtn">✦ Plan This Journey</button>
        <button class="btn-outline" id="modalSaveBtn">♡ Save Destination</button>
      </div>
    </div>
  `;

  modal.classList.add('open');

  $('#modalBookBtn')?.addEventListener('click', () => {
    modal.classList.remove('open');
    openJourneyModal();
  });
  $('#modalSaveBtn')?.addEventListener('click', function() {
    this.textContent = '♥ Saved!';
    this.style.color = 'var(--c-pink)';
    this.style.borderColor = 'var(--c-pink)';
  });
}

// ── JOURNEY MODAL ─────────────────────────────
function openJourneyModal() {
  const modal = $('#journeyModal');
  if (modal) modal.classList.add('open');
}

function closeModal(id) {
  const modal = $('#' + id);
  if (modal) modal.classList.remove('open');
}

// ── SEARCH ────────────────────────────────────
function initSearch() {
  const input = $('#globalSearch');
  const results = $('#searchResults');
  if (!input || !results) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.style.display = 'none'; return; }

    const matches = DATA.searchIndex.filter(item =>
      item.name.toLowerCase().includes(q)
    ).slice(0, 6);

    if (!matches.length) { results.style.display = 'none'; return; }

    results.innerHTML = matches.map(m => `
      <div class="search-result-item" data-id="${m.id}">
        <span class="r-icon">${m.icon}</span>
        <div>
          <div class="r-name">${m.name}</div>
          <div class="r-type">${m.type}</div>
        </div>
      </div>
    `).join('');
    results.style.display = 'block';

    results.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const target = item.dataset.id;
        results.style.display = 'none';
        input.value = '';
        const el = document.getElementById(target) || document.querySelector(`[data-id="${target}"]`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('highlight-flash');
          setTimeout(() => el.classList.remove('highlight-flash'), 1200);
        } else {
          document.querySelector(`#${target}`)?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.search-bar')) {
      results.style.display = 'none';
    }
  });
}

// ── AI CHAT ───────────────────────────────────
function initChat() {
  const trigger = $('#aiChatTrigger');
  const widget = $('#aiChatWidget');
  const closeBtn = $('#chatClose');
  const input = $('#chatInput');
  const sendBtn = $('#chatSend');

  if (!trigger) return;

  trigger.addEventListener('click', () => {
    state.chatOpen = !state.chatOpen;
    widget.classList.toggle('open', state.chatOpen);
    if (state.chatOpen) input?.focus();
  });

  closeBtn?.addEventListener('click', () => {
    state.chatOpen = false;
    widget.classList.remove('open');
  });

  sendBtn?.addEventListener('click', sendChat);
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });

  // Also open via nav AI button
  $('#aiBtn')?.addEventListener('click', () => {
    state.chatOpen = true;
    widget.classList.add('open');
    input?.focus();
  });
}

async function sendChat() {
  const input = $('#chatInput');
  const messages = $('#chatMessages');
  if (!input || !messages) return;

  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  // User message
  messages.innerHTML += `<div class="chat-msg user-msg"><span>${text}</span></div>`;

  // Typing indicator
  const typingId = 'typing-' + Date.now();
  messages.innerHTML += `
    <div class="chat-msg ai-msg" id="${typingId}">
      <div class="chat-typing">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>`;
  messages.scrollTop = messages.scrollHeight;

  await delay(randomBetween(1000, 2000));

  // Generate response
  const lower = text.toLowerCase();
  let response;
  if (lower.includes('kyoto') || lower.includes('japan')) response = DATA.aiResponses.kyoto;
  else if (lower.includes('bali') || lower.includes('indonesia')) response = DATA.aiResponses.bali;
  else if (lower.includes('iceland') || lower.includes('aurora') || lower.includes('northern lights')) response = DATA.aiResponses.iceland;
  else if (lower.includes('safari') || lower.includes('serengeti') || lower.includes('africa')) response = DATA.aiResponses.safari;
  else response = DATA.aiResponses.default[randomBetween(0, DATA.aiResponses.default.length - 1)];

  const typingEl = document.getElementById(typingId);
  if (typingEl) typingEl.outerHTML = `<div class="chat-msg ai-msg"><span>${response}</span></div>`;

  messages.scrollTop = messages.scrollHeight;
}

// ── ITINERARY GENERATOR ──────────────────────
function initBuilder() {
  const range = $('#budgetRange');
  const rangeVal = $('#rangeValue');
  const generateBtn = $('#generateItineraryBtn');

  range?.addEventListener('input', () => {
    state.budgetValue = +range.value;
    if (rangeVal) rangeVal.textContent = `$${state.budgetValue}/day`;
  });

  $$('.chip', $('#builderForm')).forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      const style = chip.dataset.style;
      if (state.selectedStyles.has(style)) state.selectedStyles.delete(style);
      else state.selectedStyles.add(style);
    });
  });

  generateBtn?.addEventListener('click', generateItinerary);
}

async function generateItinerary() {
  const dest = $('#destInput')?.value || 'Bali, Indonesia';
  const from = $('#dateFrom')?.value;
  const to = $('#dateTo')?.value;
  const preview = $('#itineraryPreview');
  const btn = $('#generateItineraryBtn');
  if (!preview) return;

  // Show loading
  btn.textContent = '✦ Generating…';
  btn.disabled = true;
  preview.innerHTML = `
    <div style="text-align:center;padding:40px;">
      <div class="placeholder-icon" style="animation: spin-glow 1s linear infinite">✦</div>
      <p style="color:var(--c-text-2);margin-top:16px;">AI is crafting your perfect journey…</p>
    </div>`;

  await delay(2500);

  const styles = [...state.selectedStyles];
  const styleKey = styles[0] || 'cultural';
  const template = DATA.itineraryTemplates[styleKey] || DATA.itineraryTemplates.cultural;

  const days = [
    { day: 'Day 1', activities: [
      { time: '08:00', icon: '🌅', name: 'Arrive & Check In', note: 'AI-selected hotel with highest guest satisfaction' },
      { time: '12:00', icon: '🍜', name: 'Local Welcome Lunch', note: 'Hidden gem restaurant, 98% AI match to your taste' },
      { time: '15:00', icon: template.activities[0].split(' ').includes('Temple') ? '🏛️' : '🗺️', name: template.activities[0], note: 'Prime timing: crowd density lowest today' },
      { time: '19:00', icon: '🌙', name: 'Evening Exploration', note: 'Night market curated for first-day wanderers' },
    ]},
    { day: 'Day 2', activities: [
      { time: '07:00', icon: '🧘', name: 'Sunrise Experience', note: 'AI-predicted optimal weather window' },
      { time: '10:00', icon: '🎨', name: template.activities[1], note: 'Expert-led, private booking secured' },
      { time: '14:00', icon: '📸', name: 'Photography Golden Hour', note: 'AI calculates best light angle for this location' },
      { time: '18:00', icon: '🍷', name: 'Curated Dinner Experience', note: 'Chef\'s table at secret location' },
    ]},
    { day: 'Day 3', activities: [
      { time: '09:00', icon: '🌿', name: template.activities[2], note: 'Early access: skip the crowds' },
      { time: '13:00', icon: '🛍️', name: 'Local Market Discovery', note: 'Artisan quarter, off tourist trail' },
      { time: '16:00', icon: '💆', name: 'Wellness & Relaxation', note: 'Voted #1 by 2,400+ verified travelers' },
    ]},
  ];

  const dateRange = from && to
    ? `${new Date(from).toLocaleDateString('en-GB', {day:'numeric',month:'short'})} – ${new Date(to).toLocaleDateString('en-GB', {day:'numeric',month:'short',year:'numeric'})}`
    : 'Flexible Dates';

  preview.innerHTML = `
    <div class="itinerary-result">
      <div class="itin-header">
        <div class="itin-dest">${dest}</div>
        <div class="itin-dates">📅 ${dateRange} · ${styles.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' & ')} Journey · $${state.budgetValue}/day budget</div>
      </div>
      <div class="itin-days">
        ${days.map(d => `
          <div class="itin-day">
            <div class="itin-day-title">✦ ${d.day}</div>
            ${d.activities.map(a => `
              <div class="itin-activity">
                <div class="itin-time">${a.time}</div>
                <div class="itin-activity-icon">${a.icon}</div>
                <div>
                  <div class="itin-activity-name">${a.name}</div>
                  <div class="itin-activity-note">${a.note}</div>
                </div>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>
    </div>`;

  btn.textContent = '✓ Itinerary Generated!';
  btn.style.background = 'linear-gradient(135deg, #00c9b1, #009e8e)';
  setTimeout(() => {
    btn.textContent = '✦ GENERATE AI ITINERARY';
    btn.style.background = '';
    btn.disabled = false;
  }, 3000);
}

// ── CONNECT ───────────────────────────────────
function handleConnect(btn) {
  const id = btn.dataset.id;
  if (state.connectedMatches.has(id)) return;
  state.connectedMatches.add(id);
  btn.textContent = '✓ Connected!';
  btn.classList.add('connected');
  btn.style.background = 'rgba(0,201,177,0.15)';
  btn.style.color = 'var(--c-teal)';
  showToast('🤝 Connection sent! Aria will be notified.');
}

// ── SAVE ──────────────────────────────────────
function handleSave(btn) {
  const id = btn.dataset.id;
  if (state.savedExperiences.has(id)) {
    state.savedExperiences.delete(id);
    btn.textContent = '♡ Save';
    btn.style.color = '';
    btn.style.borderColor = '';
  } else {
    state.savedExperiences.add(id);
    btn.textContent = '♥ Saved!';
    btn.style.color = 'var(--c-pink)';
    btn.style.borderColor = 'var(--c-pink)';
    showToast('❤️ Added to your saved experiences!');
  }
}

// ── TOAST ─────────────────────────────────────
function showToast(message) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.cssText = `
    position:fixed; bottom:100px; left:50%; transform:translateX(-50%) translateY(20px);
    background:var(--c-card); border:1px solid var(--c-border-2);
    color:var(--c-text); font-size:0.875rem; font-family:var(--font-main);
    padding:12px 24px; border-radius:32px; z-index:2000;
    box-shadow:0 8px 32px rgba(0,0,0,0.4);
    opacity:0; transition:all 0.3s ease;
    white-space:nowrap;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ── NOTIFICATIONS ─────────────────────────────
function initNotifications() {
  const btn = $('#notifBtn');
  const panel = $('#notifPanel');
  const clearBtn = $('#notifClear');

  btn?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.notifOpen = !state.notifOpen;
    panel?.classList.toggle('open', state.notifOpen);
  });

  clearBtn?.addEventListener('click', () => {
    DATA.notifications.forEach(n => n.unread = false);
    renderNotifications();
    const badge = btn?.querySelector('.notif-badge');
    if (badge) badge.style.display = 'none';
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#notifPanel') && !e.target.closest('#notifBtn')) {
      panel?.classList.remove('open');
      state.notifOpen = false;
    }
  });
}

// ── FILTERS ───────────────────────────────────
function initFilters() {
  const filters = $('#destFilters');
  if (!filters) return;

  filters.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeFilter = btn.dataset.filter;
    renderDestinations(state.activeFilter);
  });
}

// ── NAVBAR ────────────────────────────────────
function initNavbar() {
  const navbar = $('#navbar');
  const hamburger = $('#hamburger');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    document.body.classList.toggle('mobile-menu-open');
  });

  // Active nav link on scroll
  const sections = ['heroSection', 'explore', 'destinations', 'features', 'matches', 'memories', 'itineraries'];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        $$('.nav-link').forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  // Smooth scroll nav links
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.body.classList.remove('mobile-menu-open');
      }
    });
  });
}

// ── SCROLL ANIMATIONS ─────────────────────────
function observeAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ── COUNTER ANIMATION ─────────────────────────
function animateCounters() {
  $$('.stat-num').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const isDecimal = target % 1 !== 0;
    const duration = 2000;
    const start = performance.now();

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          observer.unobserve(el);
          function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = target * eased;
            el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = isDecimal ? target.toFixed(1) : target;
          }
          requestAnimationFrame(update);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(el);
  });
}

// ── MOOD SELECTOR ─────────────────────────────
function initMoodSelector() {
  const grid = $('#moodGrid');
  if (!grid) return;
  grid.addEventListener('click', e => {
    const btn = e.target.closest('.mood-btn');
    if (!btn) return;
    $$('.mood-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.selectedMood = btn.dataset.mood;
  });
}

// ── MODAL EVENTS ──────────────────────────────
function initModals() {
  $('#startJourneyBtn')?.addEventListener('click', openJourneyModal);
  $('#planKrabiBtn')?.addEventListener('click', openJourneyModal);
  $('#joinBtn')?.addEventListener('click', openJourneyModal);

  $('#exploreDestBtn')?.addEventListener('click', () => {
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  });

  $('#journeyModalClose')?.addEventListener('click', () => closeModal('journeyModal'));
  $('#destModalClose')?.addEventListener('click', () => closeModal('destModal'));

  $('#journeyModal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal('journeyModal');
  });
  $('#destModal')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeModal('destModal');
  });

  $('#modalStartBtn')?.addEventListener('click', () => {
    closeModal('journeyModal');
    document.getElementById('itineraries')?.scrollIntoView({ behavior: 'smooth' });
    showToast('✦ Let\'s build your perfect journey!');
  });

  $('#viewAllRec')?.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
  });

  $('#createMemoryBtn')?.addEventListener('click', () => {
    showToast('✨ Memory creation studio coming soon!');
  });
}

// ── NEWSLETTER ────────────────────────────────
function initNewsletter() {
  const btn = $('#newsletterBtn');
  const input = $('#newsletterEmail');
  const note = $('#newsletterNote');

  btn?.addEventListener('click', () => {
    const email = input?.value.trim();
    if (!email || !email.includes('@')) {
      if (note) { note.textContent = '⚠ Please enter a valid email'; note.style.color = 'var(--c-pink)'; }
      return;
    }
    if (note) { note.textContent = '✓ You\'re on the list! Welcome, explorer.'; note.style.color = 'var(--c-teal)'; }
    if (input) input.value = '';
    showToast('🌍 Welcome to the Ethereal Voyager community!');
  });

  input?.addEventListener('keydown', e => { if (e.key === 'Enter') btn?.click(); });
}

// ── HERO PARALLAX ─────────────────────────────
function initParallax() {
  const heroImg = $('#heroImg');
  if (!heroImg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.3;
    heroImg.style.transform = `scale(1.05) translateY(${y}px)`;
  }, { passive: true });
}

// ── INIT ─────────────────────────────────────
function init() {
  renderCuratedCards();
  renderDestinations();
  renderMatches();
  renderMemories();
  renderTestimonials();
  renderNotifications();

  initNavbar();
  initSearch();
  initChat();
  initBuilder();
  initFilters();
  initNotifications();
  initMoodSelector();
  initModals();
  initNewsletter();
  initParallax();
  animateCounters();

  // Small delay then run scroll observer
  setTimeout(observeAnimations, 200);

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal('journeyModal');
      closeModal('destModal');
      state.chatOpen = false;
      $('#aiChatWidget')?.classList.remove('open');
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      $('#globalSearch')?.focus();
    }
  });

  console.log('%c✦ Ethereal Voyager — AI Travel Platform Loaded', 'color:#d4a847;font-size:14px;font-weight:bold;');
}

document.addEventListener('DOMContentLoaded', init);
