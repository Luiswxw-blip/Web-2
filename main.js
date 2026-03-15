/**
 * main.js — CV Personal
 * jQuery + Vanilla JS
 * Efectos: navbar scroll, typed text, contador stats, animaciones AOS, skill bars, lang bars
 */

$(document).ready(function () {

  /* ===========================
     1. NAVBAR SCROLL
  =========================== */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('#mainNav').addClass('scrolled');
    } else {
      $('#mainNav').removeClass('scrolled');
    }
  });

  /* ===========================
     2. TYPED TEXT EFFECT (hero)
  =========================== */
  const phrases = [
    'Full Stack Developer',
    'Ingeniero de Sistemas',
    'Arquitecto de Software',
    'Desarrollador Web',
    'Apasionado por el Código'
  ];

  const typedEl = document.getElementById('typed-text');
  if (typedEl) {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = phrases[phraseIndex];
      if (isDeleting) {
        typedEl.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(type, 500);
          return;
        }
      } else {
        typedEl.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) {
          isDeleting = true;
          setTimeout(type, 1800);
          return;
        }
      }
      setTimeout(type, isDeleting ? 55 : 95);
    }
    type();
  }

  /* ===========================
     3. STATS COUNTER (jQuery animate)
  =========================== */
  function animateCounters() {
    $('.stat-number').each(function () {
      const $el = $(this);
      const target = parseInt($el.data('target'), 10);
      $({ n: 0 }).animate({ n: target }, {
        duration: 1800,
        easing: 'swing',
        step: function () {
          $el.text(Math.floor(this.n));
        },
        complete: function () {
          $el.text(target);
        }
      });
    });
  }

  let statsAnimated = false;
  const $statsRow = $('#statsRow');
  if ($statsRow.length) {
    $(window).on('scroll.stats', function () {
      if (!statsAnimated && isInViewport($statsRow[0])) {
        statsAnimated = true;
        animateCounters();
        $(window).off('scroll.stats');
      }
    });
    // Trigger immediately if already visible
    if (isInViewport($statsRow[0])) {
      statsAnimated = true;
      animateCounters();
    }
  }

  /* ===========================
     4. SKILL BAR ANIMATION
  =========================== */
  function animateSkillBars() {
    $('.skill-fill').each(function () {
      const width = $(this).data('width') + '%';
      if (!$(this).hasClass('animated')) {
        $(this).addClass('animated').css('width', width);
      }
    });
  }

  function animateLangBars() {
    $('.lang-fill').each(function () {
      if (!$(this).hasClass('animated')) {
        const width = $(this).attr('style').match(/width:\s*([\d.]+%)/);
        if (width) {
          const targetW = width[1];
          $(this).addClass('animated').css('width', targetW);
        }
      }
    });
  }

  /* ===========================
     5. AOS-LIKE SCROLL ANIMATIONS
  =========================== */
  function checkAOS() {
    $('[data-aos]').each(function () {
      if (!$(this).hasClass('aos-animate') && isInViewport(this, 80)) {
        const delay = parseInt($(this).data('aos-delay') || 0, 10);
        const $el = $(this);
        setTimeout(function () {
          $el.addClass('aos-animate');
        }, delay);
      }
    });
    animateSkillBars();
    animateLangBars();
  }

  $(window).on('scroll', checkAOS);
  checkAOS(); // initial check

  /* ===========================
     6. CHAR COUNTER (contacto)
  =========================== */
  $('#inputMensaje').on('input', function () {
    const len = $(this).val().length;
    $('#charCount').text(len);
    if (len > 500) {
      $(this).val($(this).val().substring(0, 500));
      $('#charCount').text(500);
    }
  });

  /* ===========================
     7. SMOOTH ANCHOR SCROLL
  =========================== */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: target.offset().top - 80 }, 600, 'swing');
    }
  });

  /* ===========================
     8. NAVBAR ACTIVE LINK
  =========================== */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  $('.nav-link').each(function () {
    const href = $(this).attr('href');
    if (href === currentPage) {
      $('.nav-link').removeClass('active');
      $(this).addClass('active');
    }
  });

  /* ===========================
     UTILS
  =========================== */
  function isInViewport(el, offset) {
    offset = offset || 60;
    const rect = el.getBoundingClientRect();
    return rect.top <= (window.innerHeight - offset) && rect.bottom >= 0;
  }

});
