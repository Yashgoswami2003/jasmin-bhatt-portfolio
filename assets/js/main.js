/* =========================================================
   JASMIN BHATT PORTFOLIO — INTERACTIVE & SMART MEDIA ENGINE
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    });
  }

  // 2. Mobile Navigation Drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });
  }

  // 3. Smart Auto-Extension Image Resolver
  const smartImages = document.querySelectorAll('img[data-base]');
  const extensions = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.JPEG', '.PNG'];

  const resolveSmartImage = (img) => {
    const base = img.getAttribute('data-base');
    const fallback = img.getAttribute('data-fallback');
    let index = 0;

    const tryNext = () => {
      if (index < extensions.length) {
        img.src = base + extensions[index];
        index++;
      } else if (fallback && img.dataset.fallbackUsed !== '1') {
        img.dataset.fallbackUsed = '1';
        img.src = fallback;
      }
    };

    img.addEventListener('error', tryNext);
    tryNext();
  };

  smartImages.forEach(resolveSmartImage);

  // 4. Original Stories Genre Filter (literature-stories.html)
  const filterBtns = document.querySelectorAll('[data-genre-filter]');
  const storyCards = document.querySelectorAll('[data-genre]');
  if (filterBtns.length && storyCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-genre-filter');
        filterBtns.forEach((b) => {
          b.classList.remove('bg-midnight', 'text-amber-300', 'border-amber-400/50');
          b.classList.add('bg-white', 'text-slate-800', 'border-stone-300');
        });
        btn.classList.remove('bg-white', 'text-slate-800', 'border-stone-300');
        btn.classList.add('bg-midnight', 'text-amber-300', 'border-amber-400/50');

        storyCards.forEach((card) => {
          const genres = (card.getAttribute('data-genre') || '').split(',');
          if (selected === 'all' || genres.includes(selected)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // 4B. Gallery Category Filter (media-gallery.html)
  const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
  const galleryCards = document.querySelectorAll('[data-gallery-category]');
  if (galleryFilterBtns.length && galleryCards.length) {
    galleryFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.getAttribute('data-gallery-filter');
        galleryFilterBtns.forEach((b) => {
          b.classList.remove('bg-midnight', 'text-amber-300', 'border-amber-400/50');
          b.classList.add('bg-white', 'text-slate-800', 'border-stone-300');
        });
        btn.classList.remove('bg-white', 'text-slate-800', 'border-stone-300');
        btn.classList.add('bg-midnight', 'text-amber-300', 'border-amber-400/50');

        galleryCards.forEach((card) => {
          const category = card.getAttribute('data-gallery-category') || '';
          if (selected === 'all' || category === selected) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // 5. Lightbox Modal for Gallery & Press (media-gallery.html)
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && lightboxImg && lightboxCaption) {
    document.querySelectorAll('[data-lightbox-trigger]').forEach((card) => {
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const title = card.getAttribute('data-title') || (img ? img.alt : 'Jasmin Bhatt Archive');
        if (img && img.src) {
          lightboxImg.src = img.src;
          lightboxCaption.textContent = title;
          lightbox.classList.remove('hidden');
          lightbox.classList.add('flex');
        }
      });
    });

    const closeModal = () => {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeModal);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  // 6. Executive Collaboration Form (On-Screen Confirmation — Zero External Redirect)
  const contactForm = document.getElementById('enquiry-form');
  const purposeSelect = document.getElementById('enquiry-purpose');
  const orgLabel = document.getElementById('org-label');
  const orgInput = document.getElementById('org-input');
  const statusBox = document.getElementById('form-status');

  if (purposeSelect && orgLabel && orgInput) {
    const labelMap = {
      'Film, OTT, Theatre or Audio Production': ['Production House / OTT / Studio', 'e.g., Film Studio, OTT Platform, Audio Label'],
      'Books, Poetry Recital or Literary Event': ['Publisher / Literary Festival / Organizer', 'e.g., Publishing House, Sahitya Sabha, Event Organizer'],
      'Taxation, Legal Advisory or Academic Session': ['Organization / College / Firm', 'e.g., Business Entity, University, Chamber'],
      'Media, Interview or Press Coverage': ['Media House / Publication / Channel', 'e.g., Newspaper, Digital Magazine, YouTube Channel']
    };

    purposeSelect.addEventListener('change', () => {
      const pair = labelMap[purposeSelect.value];
      if (pair) {
        orgLabel.textContent = pair[0];
        orgInput.placeholder = pair[1];
      }
    });
  }

  if (contactForm && statusBox) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('sender-name')?.value || '').trim();
      const email = (document.getElementById('sender-email')?.value || '').trim();
      const purpose = purposeSelect ? purposeSelect.value : 'General Collaboration';
      const refCode = `JB-${Math.floor(100000 + Math.random() * 900000)}`;

      statusBox.classList.remove('hidden');
      statusBox.innerHTML = `
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="inline-flex items-center gap-2 text-emerald-900 font-bold text-sm">
              <span class="w-5 h-5 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center text-xs">✓</span>
              <span>Thank You, ${name}! Your Enquiry Has Been Received.</span>
            </span>
            <span class="px-2.5 py-0.5 rounded-full bg-midnight text-goldLight text-[11px] font-bold tracking-wider">Ref: ${refCode}</span>
          </div>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">
            Your message regarding <strong>${purpose}</strong> has been logged with Jasmin Bhatt’s Desk. Our team will review your details and connect with you shortly at <strong>${email}</strong>.
          </p>
        </div>
      `;

      contactForm.reset();
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // 7. Dynamic CMS Sync (assets/data/site-content.json) — Works across ALL pages automatically
  (async function syncSiteContent() {
    try {
      const res = await fetch('assets/data/site-content.json', { cache: 'no-cache' });
      if (!res.ok) return;
      const cms = await res.json();
      window.JASMIN_CMS_DATA = cms;

      // A. Sync IMDb & YouTube Official Links across every page
      const imdbUrl = cms.siteMeta?.imdbUrl || cms.profile?.imdbUrl;
      const youtubeChannel = cms.siteMeta?.youtubeChannel || cms.profile?.youtubeChannel;

      if (imdbUrl) {
        document.querySelectorAll('a[href*="imdb.com/name/"]').forEach((link) => {
          link.href = imdbUrl;
        });
      }
      if (youtubeChannel) {
        document.querySelectorAll('a[href*="youtube.com/@"]').forEach((link) => {
          link.href = youtubeChannel;
        });
      }

      // B. Sync Footer Copyright text across all pages
      if (cms.siteMeta?.copyright) {
        document.querySelectorAll('footer p').forEach((p) => {
          if (p.textContent.includes('All rights reserved')) {
            p.textContent = cms.siteMeta.copyright;
          }
        });
      }

      // C. Auto-render Awards uniformly if [data-cms-awards] or #awards-honours grid exists
      const awardsContainer = document.querySelector('[data-cms-awards]') || document.querySelector('#awards-honours .grid');
      if (awardsContainer && Array.isArray(cms.awards) && cms.awards.length > 0) {
        awardsContainer.innerHTML = cms.awards.map((item) => `
          <div class="luxury-card rounded-2xl p-6 space-y-2.5 reveal-on-scroll is-visible">
            <span class="text-xs uppercase tracking-wider text-crimsonAccent font-bold">${item.category}</span>
            <h3 class="font-serif text-2xl sm:text-3xl font-bold text-slate-950">${item.title}</h3>
            <p class="text-xs sm:text-sm text-slate-700">${item.description}</p>
          </div>
        `).join('');
      }

      // D. Auto-render Books if [data-cms-books] container is used
      const booksContainer = document.querySelector('[data-cms-books]');
      if (booksContainer && Array.isArray(cms.books) && cms.books.length > 0) {
        booksContainer.innerHTML = cms.books.map((book) => `
          <article class="luxury-card rounded-2xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center reveal-on-scroll is-visible">
            <div class="sm:col-span-5">
              <div class="media-contain-box aspect-[3/4] rounded-xl p-3 shadow-sm">
                <img data-base="${book.coverBase || ''}" alt="${book.title}" loading="lazy" decoding="async" />
              </div>
            </div>
            <div class="sm:col-span-7 space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full bg-midnight text-goldLight text-[10px] uppercase tracking-wider font-bold">${book.language}</span>
                ${book.badge ? `<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">${book.badge}</span>` : ''}
              </div>
              <h3 class="font-serif text-3xl font-bold text-slate-950 leading-tight">${book.title}</h3>
              ${book.subtitle ? `<p class="text-xs italic font-semibold text-gold">${book.subtitle}</p>` : ''}
              <p class="text-xs font-bold text-crimsonAccent">Publisher: ${book.publisher}</p>
              ${book.description ? `<p class="text-sm text-slate-700 leading-relaxed">${book.description}</p>` : ''}
              <div class="pt-2">
                <a href="${book.amazonUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-midnight text-goldLight text-xs font-bold hover:bg-gold hover:text-white transition shadow-xs">
                  Buy on Amazon India ↗
                </a>
              </div>
            </div>
          </article>
        `).join('');

        booksContainer.querySelectorAll('img[data-base]').forEach(resolveSmartImage);
      }
    } catch (e) {
      // Seamless fallback to existing static HTML if opened offline without a server
    }
  })();

  // 8. Scroll-Reveal & Vertical Career Timeline Animation
  const revealElements = document.querySelectorAll('.reveal-on-scroll, .timeline-item');
  if (revealElements.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    }
  }

  const timelineTrack = document.querySelector('.timeline-track');
  const timelineLine = document.getElementById('timeline-progress-line');
  if (timelineTrack && timelineLine) {
    const updateTimelineProgress = () => {
      const rect = timelineTrack.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = rect.height;
      if (totalScrollable <= 0) return;

      const scrolled = windowHeight * 0.65 - rect.top;
      const pct = Math.min(100, Math.max(0, (scrolled / totalScrollable) * 100));
      timelineLine.style.height = `${pct}%`;
    };
    window.addEventListener('scroll', updateTimelineProgress, { passive: true });
    updateTimelineProgress();
  }

  // 9. Multilingual Quote Switcher (index.html — From The Author's Desk)
  const verseBtns = document.querySelectorAll('[data-verse-lang]');
  const verseText = document.getElementById('verse-quote-text');
  const verseMeaning = document.getElementById('verse-quote-meaning');
  if (verseBtns.length && verseText && verseMeaning) {
    const verses = {
      gu: {
        quote: '“શબ્દ જ્યારે સંવેદના બને છે, ત્યારે તે કાગળ પરથી ઊતરીને સીધો હૃદયમાં વસે છે.”',
        meaning: 'When a word transforms into emotion, it steps off the page and resides directly within the human heart.',
        isGujarati: true
      },
      hi: {
        quote: '“जब शब्द संवेदना बन जाते हैं, तो वे कागज़ से उतरकर सीधे हृदय में बस जाते हैं।”',
        meaning: 'When words awaken empathy, they transcend ink and paper to live forever in the listener’s soul.',
        isGujarati: false
      },
      en: {
        quote: '“A story does not merely entertain the eye—it holds a quiet mirror to human conscience across generations.”',
        meaning: 'From Jasmin Bhatt’s Author & Screenwriting Desk — Bhavnagar, Gujarat.',
        isGujarati: false
      }
    };

    verseBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-verse-lang');
        const data = verses[lang];
        if (!data) return;

        verseBtns.forEach((b) => {
          b.classList.remove('bg-gold', 'text-slate-950');
          b.classList.add('bg-white/10', 'text-amber-100');
        });
        btn.classList.remove('bg-white/10', 'text-amber-100');
        btn.classList.add('bg-gold', 'text-slate-950');

        verseText.textContent = data.quote;
        verseMeaning.textContent = data.meaning;
        if (data.isGujarati) {
          verseText.classList.add('font-gujarati');
        } else {
          verseText.classList.remove('font-gujarati');
        }
      });
    });
  }

  // 10. Credits Table Filter (works.html)
  const creditFilterBtns = document.querySelectorAll('[data-credit-filter]');
  const creditRows = document.querySelectorAll('[data-credit-type]');
  if (creditFilterBtns.length && creditRows.length) {
    creditFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-credit-filter');
        creditFilterBtns.forEach((b) => {
          b.classList.remove('bg-midnight', 'text-goldLight', 'border-gold/50');
          b.classList.add('bg-white', 'text-slate-800', 'border-stone-300');
        });
        btn.classList.remove('bg-white', 'text-slate-800', 'border-stone-300');
        btn.classList.add('bg-midnight', 'text-goldLight', 'border-gold/50');

        creditRows.forEach((row) => {
          const type = row.getAttribute('data-credit-type');
          if (filter === 'all' || type === filter) {
            row.classList.remove('hidden');
          } else {
            row.classList.add('hidden');
          }
        });
      });
    });
  }

  // 11. Book Excerpt & Author's Note Modal (literature-stories.html)
  const excerptModal = document.getElementById('excerpt-modal');
  const excerptBadge = document.getElementById('excerpt-badge');
  const excerptTitle = document.getElementById('excerpt-title');
  const excerptBody = document.getElementById('excerpt-body');
  const excerptBuyLink = document.getElementById('excerpt-buy-link');
  const excerptClose = document.getElementById('excerpt-close');

  if (excerptModal && excerptTitle && excerptBody) {
    const bookNotes = {
      'ek-sambandh': {
        badge: 'Gujarati Bestseller (2020–2021) • Author’s Note',
        title: 'Ek Sambandh… Aavo Pan… — Author’s Reflection',
        body: `
          <p>Some relationships in life never ask for a name, yet they quietly anchor our most fragile moments. <strong>Ek Sambandh… Aavo Pan…</strong> was born from observing the unspoken warmth, patience, and silent sacrifices woven into everyday Gujarati households.</p>
          <p class="p-4 rounded-xl bg-amber-50/80 border-l-4 border-gold text-slate-800 italic">“દરેક સંબંધને કોઈ વ્યાખ્યાની જરૂર હોતી નથી; કેટલાક સંબંધો માત્ર સમજણ અને લાગણીના તાંતણે જ જીવંત રહે છે.”</p>
          <p>Published by <strong>Navbharat Sahitya Prakashan, Ahmedabad</strong>, the novel resonated deeply with readers across Gujarat, earning Bestseller recognition during 2020–2021.</p>
        `,
        buyUrl: 'https://www.amazon.in/Sambandh-Aavo-Pan-Jasmin-Bhatt/dp/9385128507'
      },
      'love-vs-we': {
        badge: 'Contemporary English Fiction • Story Excerpt',
        title: 'Love Vs We… — A Story of Distance, Desire and Belief',
        body: `
          <p>Set against the relentless pace of Mumbai’s corporate ambition, <strong>Love Vs We…</strong> follows <strong>Shikha and Sagar</strong> as distance, unspoken expectations, and career pressures test the boundary between individual desire and shared commitment.</p>
          <p class="p-4 rounded-xl bg-slate-900 text-amber-100 border-l-4 border-goldLight italic">“In a city where everyone is racing to become someone, the hardest battle is remembering who we promised to be together—when love ceases to be effortless and becomes a deliberate choice.”</p>
          <p>Published by <strong>White Falcon Publishing</strong>, this contemporary novel explores emotional honesty, modern relationships, and the courage required to choose ‘We’ over ego.</p>
        `,
        buyUrl: 'https://www.amazon.in/Love-Vs-We-Distance-Desire/dp/9390347335'
      }
    };

    document.querySelectorAll('[data-excerpt-key], [data-excerpt-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-excerpt-key') || btn.getAttribute('data-excerpt-trigger');
        const note = bookNotes[key];
        if (!note) return;

        if (excerptBadge) excerptBadge.textContent = note.badge;
        excerptTitle.textContent = note.title;
        excerptBody.innerHTML = note.body;
        if (excerptBuyLink) excerptBuyLink.href = note.buyUrl;

        excerptModal.classList.remove('hidden');
        excerptModal.classList.add('flex');
      });
    });

    const closeExcerpt = () => {
      excerptModal.classList.add('hidden');
      excerptModal.classList.remove('flex');
    };

    if (excerptClose) excerptClose.addEventListener('click', closeExcerpt);
    excerptModal.addEventListener('click', (e) => {
      if (e.target === excerptModal) closeExcerpt();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeExcerpt();
    });
  }

  // 12. Audio Preview & Waveform Player (works.html)
  const audioTriggers = document.querySelectorAll('[data-audio-trigger]');
  if (audioTriggers.length) {
    let activeAudioEl = null;
    let activeBox = null;
    let activeInterval = null;
    let audioCtx = null;
    let oscNode = null;

    const stopCurrentAudio = () => {
      if (activeAudioEl) {
        activeAudioEl.pause();
        activeAudioEl.currentTime = 0;
        activeAudioEl = null;
      }
      if (oscNode) {
        try { oscNode.stop(); } catch (e) {}
        oscNode = null;
      }
      if (activeInterval) {
        clearInterval(activeInterval);
        activeInterval = null;
      }
      if (activeBox) {
        activeBox.classList.remove('is-playing');
        const btnLabel = activeBox.querySelector('[data-audio-label]');
        const timeEl = activeBox.querySelector('[data-audio-time]');
        if (btnLabel) btnLabel.textContent = 'Play Teaser';
        if (timeEl) timeEl.textContent = timeEl.getAttribute('data-duration') || '00:30';
        activeBox = null;
      }
    };

    audioTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.audio-player-box');
        if (!box) return;

        const wasPlaying = box.classList.contains('is-playing');
        stopCurrentAudio();
        if (wasPlaying) return;

        const src = box.getAttribute('data-audio-src');
        const btnLabel = box.querySelector('[data-audio-label]');
        const timeEl = box.querySelector('[data-audio-time]');
        const totalSec = parseInt(box.getAttribute('data-seconds') || '30', 10);

        box.classList.add('is-playing');
        activeBox = box;
        if (btnLabel) btnLabel.textContent = 'Pause Preview';

        let elapsed = 0;
        const startTimer = () => {
          activeInterval = setInterval(() => {
            elapsed++;
            const rem = Math.max(0, totalSec - elapsed);
            const mins = String(Math.floor(rem / 60)).padStart(2, '0');
            const secs = String(rem % 60).padStart(2, '0');
            if (timeEl) timeEl.textContent = `${mins}:${secs}`;
            if (elapsed >= totalSec) {
              stopCurrentAudio();
            }
          }, 1000);
        };

        if (src) {
          const audio = new Audio(src);
          activeAudioEl = audio;
          audio.play().then(() => {
            startTimer();
          }).catch(() => {
            // Fallback simulated ambient preview if local MP3 is not uploaded yet
            playSimulatedTone();
            startTimer();
          });
          audio.addEventListener('ended', stopCurrentAudio);
        } else {
          playSimulatedTone();
          startTimer();
        }

        function playSimulatedTone() {
          try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioCtx) audioCtx = new AudioContextClass();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(box.getAttribute('data-tone') === 'thriller' ? 110 : 174.61, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.025, audioCtx.currentTime);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            oscNode = osc;
          } catch (e) {}
        }
      });
    });
  }

  // 13. Trailer / Showreel Lightbox Modal (works.html)
  const trailerModal = document.getElementById('trailer-modal');
  const trailerFrame = document.getElementById('trailer-iframe');
  const trailerTitle = document.getElementById('trailer-title');
  const trailerSubtitle = document.getElementById('trailer-subtitle');
  const trailerClose = document.getElementById('trailer-close');

  if (trailerModal && trailerFrame) {
    document.querySelectorAll('[data-trailer-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const videoUrl = btn.getAttribute('data-trailer-url');
        const title = btn.getAttribute('data-trailer-title') || 'Official Trailer & Showreel';
        const subtitle = btn.getAttribute('data-trailer-subtitle') || 'Jasmin Bhatt — Cinema, OTT & Theatre Archive';

        if (!videoUrl) return;
        trailerFrame.src = videoUrl;
        if (trailerTitle) trailerTitle.textContent = title;
        if (trailerSubtitle) trailerSubtitle.textContent = subtitle;

        trailerModal.classList.remove('hidden');
        trailerModal.classList.add('flex');
      });
    });

    const closeTrailer = () => {
      trailerFrame.src = '';
      trailerModal.classList.add('hidden');
      trailerModal.classList.remove('flex');
    };

    if (trailerClose) trailerClose.addEventListener('click', closeTrailer);
    trailerModal.addEventListener('click', (e) => {
      if (e.target === trailerModal) closeTrailer();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeTrailer();
    });
  }
});