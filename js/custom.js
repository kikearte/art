
  (function ($) {
  
  "use strict";

    // NAVBAR
    $('.navbar-nav .nav-link').click(function(){
        $(".navbar-collapse").collapse('hide');
    });

    const backToTopButton = document.querySelector('.back-to-top');
    if (backToTopButton) {
      const updateBackToTopVisibility = function () {
        backToTopButton.classList.toggle('is-visible', window.scrollY > 320);
      };

      window.addEventListener('scroll', updateBackToTopVisibility, { passive: true });
      updateBackToTopVisibility();

      backToTopButton.addEventListener('click', function () {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

  })(window.jQuery);