(function(){
  const root = document.documentElement;
  const yearEl = document.getElementById('year');
  const backToTop = document.getElementById('backToTop');
  const themeToggle = document.getElementById('themeToggle');

  // Current year
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') root.setAttribute('data-theme', 'light');
  themeToggle && themeToggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    if (isLight) { root.removeAttribute('data-theme'); localStorage.setItem('theme','dark'); }
    else { root.setAttribute('data-theme', 'light'); localStorage.setItem('theme','light'); }
  });

  // Active nav based on filename
  const path = location.pathname.split('/').pop() || 'index.html';
  const key = path.replace('.html','');
  document.querySelectorAll('.nav-link').forEach(a => {
    if (a.dataset.nav === key) a.classList.add('active');
  });

  // Back to top
  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) backToTop && backToTop.classList.add('show');
    else backToTop && backToTop.classList.remove('show');
  });
  backToTop && backToTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  // Greeting button (index)
  const greetBtn = document.getElementById('greetBtn');
  const greeting = document.getElementById('greeting');
  greetBtn && greetBtn.addEventListener('click', () => {
    const h = new Date().getHours();
    const msg = h < 12 ? 'Good morning ☀️' : h < 18 ? 'Good afternoon 🌤️' : 'Good evening 🌙';
    greeting.textContent = msg + ' — thanks for visiting!';
  });

  // Social feed (index) with like buttons
  const feed = document.getElementById('feed');
  const postForm = document.getElementById('postForm');
  const postInput = document.getElementById('postInput');
  const posts = JSON.parse(localStorage.getItem('posts') || '[]');

  function renderPosts(){
    if (!feed) return;
    feed.innerHTML = '';
    posts.forEach((p, i) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="row">
          <strong>@you</strong>
          <span class="badge">${new Date(p.ts).toLocaleString()}</span>
        </div>
        <p>${p.text}</p>
        <div class="row">
          <button class="btn-ghost like" data-i="${i}"><i class="fas fa-heart"></i> ${p.likes}</button>
          <button class="btn-ghost del" data-i="${i}"><i class="fas fa-trash"></i> Delete</button>
        </div>`;
      feed.appendChild(li);
    });
  }
  function savePosts(){ localStorage.setItem('posts', JSON.stringify(posts)); }

  postForm && postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = (postInput.value || '').trim();
    if (!text) return;
    posts.unshift({ text, ts: Date.now(), likes: 0 });
    savePosts(); renderPosts(); postInput.value='';
  });

  feed && feed.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    const i = +t.dataset.i;
    if (t.classList.contains('like')) { posts[i].likes++; savePosts(); renderPosts(); }
    if (t.classList.contains('del')) { posts.splice(i,1); savePosts(); renderPosts(); }
  });

  renderPosts();

  // Gallery slideshow
  const slideImg = document.getElementById('slideImg');
  const caption = document.getElementById('caption');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const images = ['assets/gallery1.jpg','assets/gallery2.jpg','assets/gallery3.jpg'];
  let idx = 0;
  function show(i){
    if (!slideImg) return;
    idx = (i + images.length) % images.length;
    slideImg.src = images[idx];
    caption && (caption.textContent = `Image ${idx+1} of ${images.length}`);
  }
  prevBtn && prevBtn.addEventListener('click', () => show(idx-1));
  nextBtn && nextBtn.addEventListener('click', () => show(idx+1));
  show(0);

  // Contact form validation
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  function isEmail(x){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x); }
  form && form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    [name,email,message].forEach(el => el.classList.remove('error'));
    let ok = true;
    if (!name.value.trim()) { name.classList.add('error'); ok=false; }
    if (!isEmail(email.value)) { email.classList.add('error'); ok=false; }
    if (message.value.trim().length < 5) { message.classList.add('error'); ok=false; }
    if (!ok) { formMsg.textContent = 'Please fix the highlighted fields.'; return; }
    formMsg.textContent = 'Thanks! Your message has been (pretend) sent ✅';
    form.reset();
  });
})();
