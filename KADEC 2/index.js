document.addEventListener('DOMContentLoaded', function() {
    // Menu mobile
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Fermer le menu quand on clique sur un lien
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    
    // Changement de style de la navbar au scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('nav');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Animation des éléments au scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .about-content p, .contact-info, .contact-form');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Initialiser les éléments cachés
    const services = document.querySelectorAll('.service-card');
    const aboutParagraphs = document.querySelectorAll('.about-content p');
    const contactInfo = document.querySelector('.contact-info');
    const contactForm = document.querySelector('.contact-form');
    
    services.forEach(service => {
        service.style.opacity = '0';
        service.style.transform = 'translateY(30px)';
        service.style.transition = 'all 0.6s ease';
    });
    
    aboutParagraphs.forEach((para, index) => {
        para.style.opacity = '0';
        para.style.transform = 'translateY(30px)';
        para.style.transition = `all 0.6s ease ${index * 0.2}s`;
    });
    
    contactInfo.style.opacity = '0';
    contactInfo.style.transform = 'translateY(30px)';
    contactInfo.style.transition = 'all 0.6s ease';
    
    contactForm.style.opacity = '0';
    contactForm.style.transform = 'translateY(30px)';
    contactForm.style.transition = 'all 0.6s ease 0.2s';
    
    // Écouter l'événement scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Animation initiale
    animateOnScroll();
    
    // Gestion du formulaire de contact
    const contactFormElement = document.getElementById('contact-form');
    
    contactFormElement.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Récupérer les valeurs du formulaire
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value;
        
        // Ici, vous pourriez ajouter une requête AJAX pour envoyer les données
        // Pour cet exemple, nous allons simplement afficher une alerte
        
        alert(`Merci ${name} pour votre message! Nous vous contacterons bientôt.`);
        
        // Réinitialiser le formulaire
        contactFormElement.reset();
    });
    
    // Smooth scrolling pour les liens d'ancrage
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});