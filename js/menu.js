// Mobile menu functionality
class MobileMenu {
    constructor() {
        this.menuToggle = document.querySelector('.mobile-menu-toggle');
        this.nav = document.querySelector('.nav');
        this.init();
    }
    
    init() {
        this.menuToggle.addEventListener('click', () => this.toggleMenu());
        
        // Close menu when clicking on links
        document.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.nav.contains(e.target) && !this.menuToggle.contains(e.target)) {
                this.closeMenu();
            }
        });
    }
    
    toggleMenu() {
        this.menuToggle.classList.toggle('active');
        this.nav.classList.toggle('active');
        document.body.style.overflow = this.nav.classList.contains('active') ? 'hidden' : '';
    }
    
    closeMenu() {
        this.menuToggle.classList.remove('active');
        this.nav.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Dropdown menu functionality
class DropdownMenu {
    constructor() {
        this.menuItems = document.querySelectorAll('.menu-item');
        this.init();
    }
    
    init() {
        this.menuItems.forEach(item => {
            const link = item.querySelector('.nav__link');
            const dropdown = item.querySelector('.dropdown-menu');
            
            // Desktop hover
            item.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    this.showDropdown(item, dropdown);
                }
            });
            
            item.addEventListener('mouseleave', () => {
                if (window.innerWidth > 768) {
                    this.hideDropdown(item, dropdown);
                }
            });
            
            // Mobile click
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    this.toggleMobileDropdown(item, dropdown);
                }
            });
        });
        
        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.menu-item')) {
                this.closeAllDropdowns();
            }
        });
    }
    
    showDropdown(item, dropdown) {
        this.closeAllDropdowns();
        item.classList.add('active');
        dropdown.style.opacity = '1';
        dropdown.style.visibility = 'visible';
        dropdown.style.transform = 'translateY(0)';
    }
    
    hideDropdown(item, dropdown) {
        item.classList.remove('active');
        dropdown.style.opacity = '0';
        dropdown.style.visibility = 'hidden';
        dropdown.style.transform = 'translateY(-10px)';
    }
    
    toggleMobileDropdown(item, dropdown) {
        const isActive = item.classList.contains('active');
        this.closeAllDropdowns();
        
        if (!isActive) {
            item.classList.add('active');
            dropdown.style.display = 'block';
            setTimeout(() => {
                dropdown.style.opacity = '1';
                dropdown.style.visibility = 'visible';
                dropdown.style.transform = 'translateY(0)';
            }, 10);
        }
    }
    
    closeAllDropdowns() {
        this.menuItems.forEach(item => {
            const dropdown = item.querySelector('.dropdown-menu');
            item.classList.remove('active');
            dropdown.style.opacity = '0';
            dropdown.style.visibility = 'hidden';
            dropdown.style.transform = 'translateY(-10px)';
            if (window.innerWidth <= 768) {
                dropdown.style.display = 'none';
            }
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MobileMenu();
    new DropdownMenu();
});