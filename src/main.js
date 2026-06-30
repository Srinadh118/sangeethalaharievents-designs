import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggle-view');
  const toggleDot = document.getElementById('toggle-dot');
  const viewLabel = document.getElementById('view-label');
  const appContainer = document.getElementById('app');
  const printBtn = document.getElementById('btn-print');

  let isPreviewMode = false;

  const setViewMode = (preview) => {
    isPreviewMode = preview;
    if (isPreviewMode) {
      // Switch to A4 Page Preview
      appContainer.classList.remove('view-scroll');
      appContainer.classList.add('view-preview');
      toggleDot.classList.remove('translate-x-0');
      toggleDot.classList.add('translate-x-5');
      toggleBtn.classList.remove('bg-luxury-gold');
      toggleBtn.classList.add('bg-luxury-burgundy');
      toggleBtn.setAttribute('aria-checked', 'true');
      viewLabel.textContent = 'Page View';
      document.body.style.backgroundColor = 'var(--color-luxury-sand)';
    } else {
      // Switch to Web Scroll View
      appContainer.classList.remove('view-preview');
      appContainer.classList.add('view-scroll');
      toggleDot.classList.remove('translate-x-5');
      toggleDot.classList.add('translate-x-0');
      toggleBtn.classList.remove('bg-luxury-burgundy');
      toggleBtn.classList.add('bg-luxury-gold');
      toggleBtn.setAttribute('aria-checked', 'false');
      viewLabel.textContent = 'Scroll View';
      document.body.style.backgroundColor = 'var(--color-luxury-sand)';
    }
  };

  // Toggle button click listener
  toggleBtn.addEventListener('click', () => {
    setViewMode(!isPreviewMode);
  });

  // Print button click listener
  printBtn.addEventListener('click', () => {
    // Temporarily ensure we are in a printable state if needed
    // (CSS media query @media print already overrides classes, but this is a solid backup)
    window.print();
  });
});

