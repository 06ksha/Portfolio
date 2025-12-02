
const navLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('section');

function removeActive() {
  navLinks.forEach(link => link.classList.remove('active'));
}


navLinks.forEach(link => {
  link.addEventListener('click', function() {
    removeActive();
    this.classList.add('active');
  });
});


window.addEventListener('scroll', () => {
  let scrollPos = window.scrollY + 120; // Adjust based on header height
  sections.forEach(section => {
    if(scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      removeActive();
      const id = section.getAttribute('id');
      const activeLink = document.querySelector(`.nav a[href="#${id}"]`);
      if(activeLink) activeLink.classList.add('active');
    }
  });
});



document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('hero-video');
  const toggleBtn = document.getElementById('toggle-video');

  if (video && toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if(video.paused) {
        video.play();
        toggleBtn.textContent = 'Pause Video';
      } else {
        video.pause();
        toggleBtn.textContent = 'Play Video';
      }
    });
  }
});


