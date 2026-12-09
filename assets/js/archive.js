/* ==========================================================================
   The Little Book Archive — Keepsake Desk Interactions
   Hydrates window.BOOK_DATA into the 3 keepsake modals & handles animations.
   ========================================================================== */

(function () {
  'use strict';

  var activeModal = null;

  function hydrateBookData() {
    var data = window.BOOK_DATA;
    if (!data) return;

    document.title = data.title + ' — The Little Book Archive';

    var elLabel = document.getElementById('archive-label');
    if (elLabel && data.catalogNumber) {
      elLabel.textContent = 'The Little Book Archive · No. ' + data.catalogNumber;
    }

    // Cover image + graceful placeholder fallback
    var elCoverImg = document.getElementById('cover-image');
    var elPlaceholder = document.getElementById('cover-placeholder');
    var elPlaceholderTitle = document.getElementById('placeholder-title');
    var elPlaceholderAuthor = document.getElementById('placeholder-author');
    var elIdentityThumb = document.getElementById('identity-thumb');

    if (elPlaceholderTitle) elPlaceholderTitle.textContent = data.title;
    if (elPlaceholderAuthor) elPlaceholderAuthor.textContent = data.author;

    function showCoverFallback() {
      if (elCoverImg) elCoverImg.style.display = 'none';
      if (elPlaceholder) elPlaceholder.style.display = 'flex';
      if (elIdentityThumb) elIdentityThumb.style.display = 'none';
    }

    if (elCoverImg && data.coverUrl) {
      elCoverImg.src = data.coverUrl;
      elCoverImg.alt = 'Book cover of ' + data.title + ' by ' + data.author;
      elCoverImg.addEventListener('error', showCoverFallback);
      if (elIdentityThumb) {
        elIdentityThumb.src = data.coverUrl;
        elIdentityThumb.alt = data.title + ' cover';
        elIdentityThumb.addEventListener('error', function () {
          elIdentityThumb.style.display = 'none';
        });
      }
    } else {
      showCoverFallback();
    }

    // Modal 1: Book Identity
    var elIdTitle = document.getElementById('identity-title');
    var elIdAuthor = document.getElementById('identity-author');
    var elBiblioTable = document.getElementById('biblio-table');
    var elIdSources = document.getElementById('identity-sources');

    if (elIdTitle) elIdTitle.textContent = data.title;
    if (elIdAuthor) elIdAuthor.textContent = 'by ' + data.author;

    if (elBiblioTable && Array.isArray(data.bibliography)) {
      elBiblioTable.innerHTML = '';
      data.bibliography.forEach(function (row) {
        if (!row.value) return;
        var tr = document.createElement('tr');
        var th = document.createElement('th');
        th.scope = 'row';
        th.textContent = row.label;
        var td = document.createElement('td');
        td.textContent = row.value;
        tr.appendChild(th);
        tr.appendChild(td);
        elBiblioTable.appendChild(tr);
      });
    }

    if (elIdSources && Array.isArray(data.sources)) {
      elIdSources.innerHTML = '<span>Sources:</span>';
      data.sources.forEach(function (src) {
        var a = document.createElement('a');
        a.href = src.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = src.label;
        elIdSources.appendChild(a);
      });
    }

    // Modal 2: Official Blurb & Synopsis
    var elBlurb = document.getElementById('modal-blurb-quote');
    var elSynopsis = document.getElementById('modal-synopsis-body');
    var elBlurbSources = document.getElementById('blurb-sources');

    if (elBlurb) {
      if (Array.isArray(data.officialBlurb) && data.officialBlurb.length > 0) {
        elBlurb.style.display = '';
        elBlurb.innerHTML = '';
        data.officialBlurb.forEach(function (para) {
          var p = document.createElement('p');
          p.textContent = para;
          elBlurb.appendChild(p);
        });
      } else {
        elBlurb.style.display = 'none';
      }
    }

    if (elSynopsis && Array.isArray(data.officialSynopsis)) {
      elSynopsis.innerHTML = '';
      data.officialSynopsis.forEach(function (para) {
        var p = document.createElement('p');
        p.textContent = para;
        elSynopsis.appendChild(p);
      });
    }

    if (elBlurbSources && Array.isArray(data.sources)) {
      elBlurbSources.innerHTML = '<span>Official Sources:</span>';
      data.sources.forEach(function (src) {
        var a = document.createElement('a');
        a.href = src.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = src.label;
        elBlurbSources.appendChild(a);
      });
    }

    // Modal 3: A Little Letter (Placeholder or Real Letter)
    var elLetterDate = document.getElementById('letter-date');
    var elLetterBody = document.getElementById('letter-body');
    var elLetterStatus = document.getElementById('letter-status');
    var elLetterSignoff = document.getElementById('letter-signoff');

    if (data.letter) {
      if (elLetterDate) elLetterDate.textContent = data.letter.dateLabel || '';
      if (elLetterSignoff) elLetterSignoff.textContent = data.letter.signoff || '';

      if (elLetterBody) {
        elLetterBody.innerHTML = '';
        if (data.letter.isPlaceholder) {
          var p = document.createElement('p');
          p.className = 'letter-placeholder-text';
          p.textContent = data.letter.placeholderText;
          elLetterBody.appendChild(p);
          if (elLetterStatus) {
            elLetterStatus.style.display = 'inline-flex';
            elLetterStatus.textContent = data.letter.statusLabel || 'Reserved · Personal letter to be added';
          }
        } else if (Array.isArray(data.letter.paragraphs)) {
          if (data.letter.salutation) {
            var sal = document.createElement('p');
            sal.className = 'letter-salutation';
            sal.textContent = data.letter.salutation;
            elLetterBody.appendChild(sal);
          }
          data.letter.paragraphs.forEach(function (para) {
            var p = document.createElement('p');
            p.className = 'letter-paragraph';
            p.textContent = para;
            elLetterBody.appendChild(p);
          });
          if (data.letter.closing) {
            var cls = document.createElement('p');
            cls.className = 'letter-closing';
            cls.textContent = data.letter.closing;
            elLetterBody.appendChild(cls);
          }
          if (elLetterStatus) elLetterStatus.style.display = 'none';
        }
      }
    }
  }

  function openModal(modalId, onCloseCleanup) {
    var modal = document.getElementById(modalId);
    if (!modal) return;
    activeModal = { element: modal, cleanup: onCloseCleanup };
    modal.classList.add('is-visible');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeActiveModal() {
    if (!activeModal) return;
    activeModal.element.classList.remove('is-visible');
    activeModal.element.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (typeof activeModal.cleanup === 'function') {
      activeModal.cleanup();
    }
    activeModal = null;
  }

  function initInteractions() {
    var objCover = document.getElementById('obj-cover');
    var objMiniBook = document.getElementById('obj-mini-book');
    var objEnvelope = document.getElementById('obj-envelope');

    // Object 1: Book Cover -> Book Identity Modal
    if (objCover) {
      objCover.addEventListener('click', function () {
        openModal('modal-identity');
      });
    }

    // Object 2: Miniature Illustrated Book -> Page-turn animation -> Blurb Modal
    if (objMiniBook) {
      objMiniBook.addEventListener('click', function () {
        objMiniBook.classList.add('is-opening');
        window.setTimeout(function () {
          openModal('modal-blurb', function () {
            objMiniBook.classList.remove('is-opening');
          });
        }, 320);
      });
    }

    // Object 3: Sealed Envelope -> Flap & Paper Reveal -> Letter Modal
    if (objEnvelope) {
      objEnvelope.addEventListener('click', function () {
        objEnvelope.classList.add('is-opening');
        window.setTimeout(function () {
          openModal('modal-letter', function () {
            objEnvelope.classList.remove('is-opening');
          });
        }, 360);
      });
    }

    // Close modal on close button or backdrop click
    document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) {
          closeActiveModal();
        }
      });
      var closeBtn = backdrop.querySelector('.modal-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeActiveModal);
      }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeModal) {
        closeActiveModal();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    hydrateBookData();
    initInteractions();
  });
})();
