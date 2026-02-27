// Navegación suave y centrado de secciones
document.addEventListener('DOMContentLoaded', function() {
    // Obtener todos los enlaces del menú de navegación
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Obtener el ID de la sección objetivo
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calcular la posición para centrar la sección
                const sectionRect = targetSection.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                const sectionHeight = sectionRect.height;
                
                // Calcular el scroll necesario para centrar la sección
                const scrollTop = window.pageYOffset + sectionRect.top - (windowHeight / 2) + (sectionHeight / 2);
                
                // Desplazamiento suave
                window.scrollTo({
                    top: scrollTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}); 