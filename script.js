document.addEventListener('DOMContentLoaded', () => {

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu on link click
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Form submission handling
    const enrollmentForm = document.getElementById('enrollmentForm');
    if (enrollmentForm) {
        enrollmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values (just to show we captured them)
            const formData = new FormData(enrollmentForm);
            const user = {
                nombre: formData.get('nombre'),
                apellidos: formData.get('apellidos'),
                telefono: formData.get('telefono')
            };

            // Custom modern alert or simple alert
            alert(`¡Gracias por inscribirte, ${user.nombre}! Tu solicitud ha sido enviada con éxito. Próximamente un asesor de Sport Gym se comunicará al ${user.telefono}.`);
            
            // Add enrolled user to list
            const enrolledList = document.getElementById('enrolledList');
            if (enrolledList) {
                const placeholder = enrolledList.querySelector('.placeholder-item');
                if (placeholder) {
                    placeholder.remove();
                }

                const newItem = document.createElement('div');
                newItem.className = 'enrolled-item';
                newItem.innerHTML = `
                    <div class="avatar">⚡</div>
                    <div class="info">
                        <h4>${user.nombre} ${user.apellidos}</h4>
                        <p>Tel: ${user.telefono}</p>
                    </div>
                `;
                enrolledList.insertBefore(newItem, enrolledList.firstChild);
            }

            enrollmentForm.reset();
        });
    }

    // Reveal animations on scroll
    const sections = document.querySelectorAll('.section');
    
    const revealSection = (entries, observer) => {
        const [entry] = entries;
        if (!entry.isIntersecting) return;
        
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
    };

    const sectionObserver = new IntersectionObserver(revealSection, {
        root: null,
        threshold: 0.15,
    });

    sections.forEach(sec => {
        sec.style.opacity = 0;
        sec.style.transform = 'translateY(30px)';
        sec.style.transition = 'all 0.8s ease-out';
        sectionObserver.observe(sec);
    });
});
