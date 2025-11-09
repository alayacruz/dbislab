document.addEventListener("DOMContentLoaded", function() {

  
    const sectionsToAnimate = document.querySelectorAll('section.hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          
            if (entry.isIntersecting) {
             
                entry.target.classList.add('show');
              
            }
        });
    }, {
        root: null, 
        threshold: 0.1, 
    });


    sectionsToAnimate.forEach(section => {
        observer.observe(section);
    });

    
  
    
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';

       
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
          
            if (window.scrollY >= sectionTop - sectionHeight / 3) {
                currentSectionId = section.getAttribute('id');
            }
        });

    
        navLinks.forEach(link => {
            link.classList.remove('active');
           
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

});