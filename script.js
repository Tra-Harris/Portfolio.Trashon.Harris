
  // Define a palette of colors
  const colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#9D4EDD', '#FF9F1C'];

  // Select all hero letters
  const letters = document.querySelectorAll('.hero-hover');

  letters.forEach(letter => {
    letter.addEventListener('mouseenter', () => {
      // Pick a random color from the palette
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      letter.style.color = randomColor;
    });

    letter.addEventListener('mouseleave', () => {
      // Reset color to default (white) when not hovering
      letter.style.color = '#fff';
    });
  });
  
const faders = document.querySelectorAll('.fade-in');

const appearOnScroll = new IntersectionObserver(
  function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');   // fade in when visible
      } else {
        entry.target.classList.remove('show'); // fade out when not visible
      }
    });
  },
  { threshold: 0.2 }
);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

window.addEventListener('scroll', () => {
  const section = document.querySelector('.contact-section');
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.8) {
    section.classList.add('show');
  }
});
const toggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Check for saved theme in localStorage
  if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
  }

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');

    // Save theme preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Change icon
    toggleBtn.innerHTML = isDark
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });

