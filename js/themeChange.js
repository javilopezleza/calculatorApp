const switchThemeButton = document.getElementById('switch-theme');
const switchThemeIcon = document.getElementById('icon');

// Función para aplicar tema y guardar en localStorage
function setTheme(theme) {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);

    // Cambiar icono según el tema
    if(theme === 'dark') {
        switchThemeIcon.classList.remove('fa-sun');
        switchThemeIcon.classList.add('fa-moon');
    } else {
        switchThemeIcon.classList.remove('fa-moon');
        switchThemeIcon.classList.add('fa-sun');
    }
}

// Inicializar según localStorage
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

// Listener para cambiar tema al hacer click
switchThemeButton.addEventListener("click", () => {
    const newTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
    setTheme(newTheme);
});
