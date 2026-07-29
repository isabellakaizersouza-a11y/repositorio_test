// 1. Alternar Tema Claro / Escuro
const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  // Troca o ícone conforme o tema
  if (document.body.classList.contains('dark-mode')) {
    themeToggleBtn.textContent = '☀️';
  } else {
    themeToggleBtn.textContent = '🌙';
  }
});

// 2. Contador de Curtidas Interativo
const likeButtons = document.querySelectorAll('.btn-like');

likeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const countSpan = button.querySelector('.like-count');
    let currentLikes = parseInt(countSpan.textContent);
    
    if (button.classList.contains('liked')) {
      button.classList.remove('liked');
      countSpan.textContent = currentLikes - 1;
      button.style.borderColor = 'var(--border-color)';
    } else {
      button.classList.add('liked');
      countSpan.textContent = currentLikes + 1;
      button.style.borderColor = '#e74c3c';
    }
  });
});