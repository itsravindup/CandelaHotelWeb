/* 
    Candela Hotel - Main Logic
*/

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    
    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Simplified for now)
    const createMobileMenu = () => {
        const navContainer = document.querySelector('.nav-container');
        const burger = document.createElement('div');
        burger.className = 'burger-menu';
        burger.innerHTML = '<span class="line"></span><span class="line"></span><span class="line"></span>';
        burger.style.display = 'none'; // Only visible in CSS media queries if we add icons
        
        // CSS for burger (inline for simplicity or move to style.css)
        const style = document.createElement('style');
        style.textContent = `
            .burger-menu {
                cursor: pointer;
                transition: transform 0.3s ease;
            }
            .burger-menu .line {
                width: 25px;
                height: 3px;
                background-color: var(--text-light);
                display: block;
                margin: 5px 0;
            }
            header.scrolled .burger-menu .line {
                background-color: var(--primary-color);
            }
            @media (max-width: 992px) {
                .burger-menu { display: block !important; }
            }
        `;
        document.head.appendChild(style);
        navContainer.appendChild(burger);

        burger.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.toggle('active');
            
            if (navLinks.classList.contains('active')) {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'white';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
                
                navLinks.querySelectorAll('a').forEach(a => a.style.color = 'var(--primary-color)');
            } else {
                navLinks.style.display = 'none';
            }
        });
    };

    createMobileMenu();
});
