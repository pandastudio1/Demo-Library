document.addEventListener('DOMContentLoaded', () => {
  // Build modal DOM and append to body
  const modal = document.createElement('div');
  modal.className = 'request-modal';
  modal.innerHTML = `
    <div class="modal-card">
      <div class="modal-header">
        <h3>Request Material Sample</h3>
        <button class="close-btn" aria-label="Close">✕</button>
      </div>
      <form class="request-form">
        <label>Material Name<br/><input name="material" required placeholder="Material name" /></label>
        <label>Your Name<br/><input name="name" required placeholder="Your name" /></label>
        <label>Email<br/><input name="email" type="email" required placeholder="you@example.com" /></label>
        <label>Message<br/><textarea name="message" rows="3" placeholder="Optional details"></textarea></label>
        <div style="margin-top:0.6rem;text-align:right;">
          <button type="submit" class="btn-submit">Send Request</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  const openBtns = document.querySelectorAll('.nav-request-btn');
  openBtns.forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    modal.classList.add('open');
    const first = modal.querySelector('input[name="material"]');
    if (first) first.focus();
  }));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  modal.querySelector('.close-btn').addEventListener('click', () => modal.classList.remove('open'));

  modal.querySelector('.request-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = Object.fromEntries(fd.entries());
    console.log('Demo request submitted:', payload);
    alert('Demo request submitted (check console).');
    modal.classList.remove('open');
    e.target.reset();
  });

  // Create left-bottom back-to-top button
  const scrollBtn = document.createElement('button');
  scrollBtn.className = 'scroll-top-left';
  scrollBtn.setAttribute('aria-label', 'Scroll to top');
  scrollBtn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 8l-6 6h12l-6-6z" fill="#123e6b"/></svg>
    <span class="tip">Back to top</span>
  `;
  document.body.appendChild(scrollBtn);

  // Show button when scrolling down
  function checkScroll() {
    if (window.scrollY > 220) scrollBtn.classList.add('show'); else scrollBtn.classList.remove('show');
  }
  checkScroll();
  window.addEventListener('scroll', checkScroll, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
