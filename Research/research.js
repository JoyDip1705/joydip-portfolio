// Research page JS - save as Research/research.js

document.addEventListener('DOMContentLoaded', function () {
  const pubToggle = document.getElementById('pubToggle');
  const projToggle = document.getElementById('projToggle');
  const pubContent = document.getElementById('pubContent');
  const projContent = document.getElementById('projContent');

  // Toggle function for main panels
  function togglePanel(button, panel) {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', !isOpen);
    if (!isOpen) {
      panel.hidden = false;
      button.querySelector('.icon').classList.remove('fa-square-caret-down');
      button.querySelector('.icon').classList.add('fa-square-caret-up');
    } else {
      panel.hidden = true;
      button.querySelector('.icon').classList.remove('fa-square-caret-up');
      button.querySelector('.icon').classList.add('fa-square-caret-down');
    }
  }

  pubToggle && pubToggle.addEventListener('click', function () {
    // close other if open
    if (projToggle.getAttribute('aria-expanded') === 'true') {
      togglePanel(projToggle, projContent);
    }
    togglePanel(pubToggle, pubContent);
  });

  projToggle && projToggle.addEventListener('click', function () {
    // close other if open
    if (pubToggle.getAttribute('aria-expanded') === 'true') {
      togglePanel(pubToggle, pubContent);
    }
    togglePanel(projToggle, projContent);
  });

  // --- Inner tabs for Projects/Conferences/Workshops ---
  const innerTabs = document.querySelectorAll('.inner-tab');
  const innerContents = document.querySelectorAll('.inner-content');

  innerTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      innerTabs.forEach(t => t.classList.remove('active'));
      innerContents.forEach(c => c.style.display = 'none');

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-inner');
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.style.display = 'block';
      }
    });
  });

});
