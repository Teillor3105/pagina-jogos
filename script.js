/* ── SLIDESHOW ── */
let currentSlide = 0;
let autoSlideInterval;

function goToSlide(index) {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  if (!slides.length) return;

  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function changeSlide(dir) {
  resetAutoSlide();
  goToSlide(currentSlide + dir);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
}

// Start auto-slide on pages that have a slider
if (document.querySelector('.hero-slider')) {
  resetAutoSlide();
}

/* ── CONTATO ── */
function togglePlatform(btn) {
  btn.classList.toggle('selected');
}

function enviarMensagem() {
  const nome     = document.getElementById('nome')?.value.trim();
  const email    = document.getElementById('email')?.value.trim();
  const assunto  = document.getElementById('assunto')?.value;
  const mensagem = document.getElementById('mensagem')?.value.trim();

  if (!nome || !email || !assunto || !mensagem) {
    alert('Por favor, preencha todos os campos obrigatórios.');
    return;
  }

  alert('Mensagem enviada com sucesso! Responderemos em breve.');
}
