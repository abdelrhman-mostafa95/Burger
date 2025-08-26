const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
  body.classList.toggle('bg-dark-1');
  body.classList.toggle('bg-dark-2');

  const icon = themeToggle.querySelector('i');
  if (body.classList.contains('bg-dark-1')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
    console.log("Switched to bg-dark-1");
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
    console.log("Switched to bg-dark-2");
  }
});
