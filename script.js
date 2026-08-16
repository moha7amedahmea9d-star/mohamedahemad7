document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.querySelector('.preloader');
  const nav = document.querySelector('.floating-nav');
  const navToggle = document.querySelector('.nav-toggle');
  const menuLinks = document.querySelectorAll('.nav-menu a');
  const soundToggle = document.querySelector('.sound-toggle');
  const cursor = document.querySelector('.cursor');
  const cursorLabel = document.querySelector('.cursor-label');

  const hero = document.querySelector('.hero');
  const heroVideo = document.querySelector('.hero-video');

  if (preloader) {
    window.setTimeout(() => {
      preloader.classList.add('is-hidden');
    }, 1000);
  }

  navToggle?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const dishData = {
    land: {
      category: 'Land',
      name: 'Charred Duck Breast',
      origin: 'Bourgogne',
      ingredients: 'Pomegranate, celeriac, juniper',
      note: 'A dish built with smoke, acid, and restraint.',
      price: '$38',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
      prep: 'Seared over oak embers'
    },
    sea: {
      category: 'Sea',
      name: 'Cured Mackerel',
      origin: 'North Atlantic',
      ingredients: 'Beetroot, dill, rye crisp',
      note: 'Cold, mineral, and quietly electric on the palate.',
      price: '$29',
      image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=1200&q=80',
      prep: 'Brined and finished with lemon oil'
    },
    garden: {
      category: 'Garden',
      name: 'Wild Mushroom Tart',
      origin: 'Provence',
      ingredients: 'Chestnut cream, truffle, thyme',
      note: 'A soft, forested sweetness touched with smoke.',
      price: '$26',
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
      prep: 'Wood-fired and finished with butter'
    },
    fire: {
      category: 'Fire',
      name: 'Smoked Courgette',
      origin: 'Languedoc',
      ingredients: 'Harissa, lemon, toasted seeds',
      note: 'Warmth first, then depth, then a lingering lift.',
      price: '$24',
      image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
      prep: 'Charred to aromatic sweetness'
    },
    dessert: {
      category: 'Dessert',
      name: 'Pear and Almond',
      origin: 'Aube Valley',
      ingredients: 'Brown butter, roasted hazelnut, caramel',
      note: 'Silken, warm, and lingering with a finish of spice.',
      price: '$18',
      image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1200&q=80',
      prep: 'Baked slowly to a bittersweet finish'
    }
  };

  const categoryButtons = document.querySelectorAll('.category-btn');
  const dishImage = document.getElementById('dish-image');
  const dishName = document.getElementById('dish-name');
  const dishOrigin = document.getElementById('dish-origin');
  const dishIngredients = document.getElementById('dish-ingredients');
  const dishNote = document.getElementById('dish-note');
  const dishPrice = document.getElementById('dish-price');
  const dishCategory = document.getElementById('dish-category');

  const detailImage = document.getElementById('detail-image');
  const detailName = document.getElementById('detail-name');
  const detailOrigin = document.getElementById('detail-origin');
  const detailIngredients = document.getElementById('detail-ingredients');
  const detailNote = document.getElementById('detail-note');
  const detailPrice = document.getElementById('detail-price');
  const detailCategory = document.getElementById('detail-category');
  const detailPrep = document.getElementById('detail-prep');
  const detailState = document.querySelector('.dish-detail');
  const detailBackdrop = document.querySelector('.detail-backdrop');
  const detailClose = document.querySelector('.detail-close');
  const detailTrigger = document.querySelector('.detail-trigger');
  const nextDishButton = document.querySelector('.menu-next');

  let activeCategory = 'land';
  let dishOrder = Object.keys(dishData);

  function setDish(categoryKey) {
    const dish = dishData[categoryKey];
    if (!dish) return;

    activeCategory = categoryKey;
    dishCategory.textContent = dish.category;
    dishName.textContent = dish.name;
    dishOrigin.textContent = dish.origin;
    dishIngredients.textContent = dish.ingredients;
    dishNote.textContent = dish.note;
    dishPrice.textContent = dish.price;
    dishImage.src = dish.image;
    dishImage.alt = dish.name;

    detailCategory.textContent = dish.category;
    detailName.textContent = dish.name;
    detailOrigin.textContent = dish.origin;
    detailIngredients.textContent = dish.ingredients;
    detailNote.textContent = dish.note;
    detailPrice.textContent = dish.price;
    detailImage.src = dish.image;
    detailImage.alt = dish.name;
    detailPrep.textContent = dish.prep;

    categoryButtons.forEach((button) => {
      button.classList.toggle('is-active', button.dataset.category === categoryKey);
    });
  }

  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => setDish(button.dataset.category));
  });

  nextDishButton?.addEventListener('click', () => {
    const currentIndex = dishOrder.indexOf(activeCategory);
    const nextIndex = (currentIndex + 1) % dishOrder.length;
    setDish(dishOrder[nextIndex]);
  });

  detailTrigger?.addEventListener('click', () => {
    detailState.classList.add('is-open');
    detailState.setAttribute('aria-hidden', 'false');
  });

  detailBackdrop?.addEventListener('click', closeDetail);
  detailClose?.addEventListener('click', closeDetail);

  function closeDetail() {
    detailState.classList.remove('is-open');
    detailState.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && detailState.classList.contains('is-open')) closeDetail();
  });

  setDish(activeCategory);

  if (window.matchMedia('(pointer: fine)').matches) {
    const moveCursor = (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    };

    document.addEventListener('pointermove', moveCursor);
    document.addEventListener('pointerenter', () => cursor.classList.add('is-visible'));
    document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));

    const hoverTargets = document.querySelectorAll('a, button, .story-photo, .menu-visual, .chef-visual, .house-main, .sequence-panel');

    hoverTargets.forEach((target) => {
      target.addEventListener('pointerenter', () => {
        const label = target.closest('a') ? 'Explore' : target.closest('button') ? 'Book' : 'View';
        cursorLabel.textContent = label;
        cursor.classList.add('is-hovered');
      });

      target.addEventListener('pointerleave', () => {
        cursorLabel.textContent = 'View';
        cursor.classList.remove('is-hovered');
      });
    });
  } else {
    cursor.style.display = 'none';
  }

  const speechAudioContext = window.AudioContext || window.webkitAudioContext;
  let ambienceAudio = null;

  const createAmbientTone = () => {
    if (!speechAudioContext) return;

    if (!ambienceAudio) {
      ambienceAudio = new speechAudioContext();
      const master = ambienceAudio.createGain();
      master.gain.value = 0.04;
      master.connect(ambienceAudio.destination);

      const oscillators = [
        ambienceAudio.createOscillator(),
        ambienceAudio.createOscillator(),
        ambienceAudio.createOscillator()
      ];

      oscillators[0].type = 'sine';
      oscillators[1].type = 'triangle';
      oscillators[2].type = 'sine';

      oscillators[0].frequency.value = 110;
      oscillators[1].frequency.value = 164.81;
      oscillators[2].frequency.value = 220;

      oscillators[0].connect(master);
      oscillators[1].connect(master);
      oscillators[2].connect(master);

      oscillators.forEach((osc) => {
        osc.start();
      });

      const lfo = ambienceAudio.createOscillator();
      const lfoGain = ambienceAudio.createGain();
      lfo.type = 'sine';
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 10;
      lfo.connect(lfoGain);
      lfoGain.connect(oscillators[0].frequency);
      lfoGain.connect(oscillators[1].frequency);
      lfo.start();
    }

    if (ambienceAudio.state === 'suspended') {
      ambienceAudio.resume();
    }
  };

  soundToggle?.addEventListener('click', async () => {
    const isOn = soundToggle.classList.toggle('is-on');
    soundToggle.textContent = isOn ? 'Sound Off' : 'Sound On';

    if (isOn) {
      createAmbientTone();
    } else if (ambienceAudio) {
      ambienceAudio.suspend();
    }
  });

  const revealItems = document.querySelectorAll('.reveal-up, .reveal-line, .reveal-image');

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray('.reveal-up').forEach((item) => {
      gsap.fromTo(item, {
        opacity: 0,
        y: 30
      }, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 82%'
        }
      });
    });

    gsap.utils.toArray('.reveal-line').forEach((item) => {
      gsap.fromTo(item, {
        opacity: 0,
        y: 36
      }, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 82%'
        }
      });
    });

    gsap.utils.toArray('.reveal-image').forEach((item) => {
      gsap.fromTo(item, {
        opacity: 0,
        y: 40,
        scale: 1.04
      }, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 82%'
        }
      });
    });

    gsap.to('.hero-video', {
      scale: 1.08,
      duration: 1.6,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.hero-overlay', {
      opacity: 0.6,
      duration: 1.3,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.sequence-panel', {
      opacity: 1,
      duration: 1,
      ease: 'none',
      stagger: 0.15,
      scrollTrigger: {
        trigger: '.sequence-wrap',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    });
  } else {
    revealItems.forEach((item) => item.style.opacity = '1');
  }

  const form = document.querySelector('.booking-form');
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const confirmation = document.querySelector('.reservation-confirmation');
    confirmation.classList.add('is-visible');
  });
});
