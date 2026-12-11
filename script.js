    const slides = Array.from(document.querySelectorAll('.slide'));
    const deck = document.getElementById('deck');
    const counterLabel = document.getElementById('counterLabel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const viewModeBtn = document.getElementById('viewModeBtn');
    const pillsContainer = document.getElementById('slidePills');
    const btnLangAr = document.getElementById('btnLangAr');
    const btnLangFr = document.getElementById('btnLangFr');

    let current = 0;
    let allView = false;
    let lang = 'ar';

    function setLang(newLang) {
      lang = newLang === 'fr' ? 'fr' : 'ar';
      document.documentElement.setAttribute('data-lang', lang);
      document.documentElement.setAttribute('lang', lang);
      document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      btnLangAr.classList.toggle('active-lang', lang === 'ar');
      btnLangFr.classList.toggle('active-lang', lang === 'fr');
      buildPills();
      updateUI();
    }

    function buildPills() {
      pillsContainer.innerHTML = '';
      slides.forEach((s, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slide-pill' + (idx === current ? ' active' : '');
        btn.textContent = lang === 'ar' ? s.dataset.titleAr : s.dataset.titleFr;
        btn.onclick = () => goToSlide(idx);
        pillsContainer.appendChild(btn);
      });
    }

    function updateUI() {
      slides.forEach((s, idx) => s.classList.toggle('active', idx === current));
      counterLabel.textContent = `${current + 1} / ${slides.length}`;
      prevBtn.disabled = allView || current === 0;
      nextBtn.disabled = allView || current === slides.length - 1;
      const pills = pillsContainer.querySelectorAll('.slide-pill');
      pills.forEach((p, idx) => p.classList.toggle('active', idx === current));
    }

    function goToSlide(idx) {
      if (allView) toggleAllView();
      current = Math.max(0, Math.min(slides.length - 1, idx));
      updateUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function nextSlide() {
      if (current < slides.length - 1) goToSlide(current + 1);
    }

    function prevSlide() {
      if (current > 0) goToSlide(current - 1);
    }

    function toggleAllView() {
      allView = !allView;
      deck.classList.toggle('all-view', allView);
      viewModeBtn.innerHTML = allView
        ? '<span class="lang-ar">العودة لوضع الشرائح</span><span class="lang-fr">Mode Diaporama</span>'
        : '<span class="lang-ar">عرض الدليل الكامل</span><span class="lang-fr">Vue Manuel Complet</span>';
      updateUI();
    }

    document.addEventListener('keydown', (e) => {
      if (allView) return;
      const isNextKey =
        e.key === ' ' ||
        e.key === 'PageDown' ||
        (lang === 'ar' ? e.key === 'ArrowLeft' : e.key === 'ArrowRight');
      const isPrevKey =
        e.key === 'PageUp' ||
        (lang === 'ar' ? e.key === 'ArrowRight' : e.key === 'ArrowLeft');
      if (isNextKey) {
        e.preventDefault();
        nextSlide();
      } else if (isPrevKey) {
        e.preventDefault();
        prevSlide();
      }
    });

    setLang('ar');