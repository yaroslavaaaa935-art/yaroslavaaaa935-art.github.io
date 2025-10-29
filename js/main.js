// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', () => {

    // Яндекс карта с точным адресом
function initMap() {
    // Точные координаты для "Бакинская улица, 8А, Волгоград"
    const companyCoords = [48.708050, 44.513318]; // Уточненные координаты
    
    // Создание карты
    const map = new ymaps.Map('map', {
        center: companyCoords,
        zoom: 17, // Увеличение масштаба
        controls: ['zoomControl', 'fullscreenControl']
    });

    // кастомная метка
    const placemark = new ymaps.Placemark(companyCoords, {
        balloonContentHeader: 'Агентство "Режим Полёта"',
        balloonContentBody: `
            <div style="margin: 10px 0;">
                <strong>Адрес:</strong><br>
                Бакинская улица, 8А<br>
                Волгоград
            </div>
            <div style="margin: 10px 0;">
                <strong>Телефон:</strong><br>
                +7 8442 60-77-57
            </div>
            <div style="margin: 10px 0;">
                <strong>Режим работы:</strong><br>
                Пн-Вс: 9:00-21:00
            </div>
        `,
        balloonContentFooter: 'Креативные мероприятия'
    }, {
        // Кастомная иконка метки
        preset: 'islands#redIcon',
        iconColor: '#353535',
        hideIconOnBalloonOpen: false
    });

    // Добавляем метку на карту
    map.geoObjects.add(placemark);
    
    // Автоматически открываем балун при загрузке
    placemark.balloon.open();
    
    //  поиск по организациям поблизости
    const searchControl = new ymaps.control.SearchControl({
        options: {
            float: 'right',
            noPlacemark: true
        }
    });
    
    map.controls.add(searchControl);
}

// Инициализируем карту после загрузки API
if (typeof ymaps !== 'undefined') {
    ymaps.ready(initMap);
} else {
    // Если API еще не загружен, ждем его загрузки
    const checkYMaps = setInterval(() => {
        if (typeof ymaps !== 'undefined') {
            clearInterval(checkYMaps);
            ymaps.ready(initMap);
        }
    }, 100);
}
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header background on scroll
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(247, 247, 247, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = 'var(--background-color)';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollY = window.scrollY;
    });
    
    // Animation for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });

    // Border animation on hover for service cards
    serviceCards.forEach(card => {
        const border = card.querySelector('.service-card__border');
        
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
            border.style.opacity = '1';
            border.style.transform = 'rotate(-4deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
            border.style.opacity = '0';
            border.style.transform = 'rotate(0deg)';
        });
    });
    
    // Form handling
    const handleFormSubmit = (form) => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            console.log('Form submitted');
        });
    };
    
    // Анимация заливки текста при скролле - ЗАПОМИНАЕТ СОСТОЯНИЕ
    const missionTitle = document.querySelector('.mission__title');
    const missionDescription = document.querySelector('.mission__description');
    
    let isRevealed = false;
    let hasBeenRevealed = false; // Флаг, что анимация уже сработала
    
    const missionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasBeenRevealed) {
                missionTitle.classList.add('revealed');
                missionDescription.classList.add('revealed');
                isRevealed = true;
                hasBeenRevealed = true; // Устанавливаем флаг, что анимация уже была
            } else if (entry.isIntersecting && hasBeenRevealed) {
                // Если уже были показаны, просто поддерживаем состояние
                missionTitle.classList.add('revealed');
                missionDescription.classList.add('revealed');
                isRevealed = true;
            }
            // УБРАЛИ УСЛОВИЕ ДЛЯ УДАЛЕНИЯ КЛАССОВ - заливка больше не пропадает
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    });

    if (missionTitle) {
        missionObserver.observe(missionTitle);
    }

    // Initialize any forms
    document.querySelectorAll('form').forEach(handleFormSubmit);
});