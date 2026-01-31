document.addEventListener('DOMContentLoaded', () => {
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');

    // Sprawdź, czy użytkownik już zaakceptował cookies
    // Używamy localStorage, aby zapamiętać wybór nawet po odświeżeniu strony
    if (!localStorage.getItem('cookiesAccepted')) {
        cookieBanner.classList.remove('hidden');
    } else {
        cookieBanner.classList.add('hidden');
    }

    // Obsługa kliknięcia przycisku
    acceptBtn.addEventListener('click', () => {
        // Zapisz zgodę w przeglądarce użytkownika
        localStorage.setItem('cookiesAccepted', 'true');
        
        // Ukryj baner
        cookieBanner.classList.add('hidden');
    });

    // Opcjonalnie: Prosta obsługa menu mobilnego (jeśli potrzebna)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if(navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '60px';
                navLinks.style.right = '0';
                navLinks.style.background = '#1e293b';
                navLinks.style.width = '100%';
                navLinks.style.padding = '20px';
            }
        });
    }
});

// --- Obsługa Karuzeli Nieskończonej (Infinite Loop) ---

const carouselContainer = document.querySelector('.carousel-container');
const track = document.querySelector('.carousel-track');
let slides = document.querySelectorAll('.testimonial-slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

// Klonujemy pierwszy i ostatni slajd, aby stworzyć iluzję nieskończoności
const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length - 1].cloneNode(true);

// Dodajemy identyfikatory dla łatwiejszego rozpoznania
firstClone.id = 'first-clone';
lastClone.id = 'last-clone';

// Dodajemy klony do ścieżki (tracka)
track.append(firstClone);
track.prepend(lastClone);

// Pobieramy ponownie wszystkie slajdy (teraz razem z klonami)
const allSlides = document.querySelectorAll('.testimonial-slide');

// Ustawiamy start na indeks 1 (bo indeks 0 to teraz nasz klon ostatniego slajdu)
let index = 1;
let isTransitioning = false; // Zabezpieczenie przed szybkim klikaniem

// Ustawiamy pozycję startową (przesuwamy o 100%, żeby ominąć klona z lewej)
track.style.transform = `translateX(${-100 * index}%)`;

// Główna funkcja przesuwająca
const moveToSlide = () => {
    if (isTransitioning) return;
    isTransitioning = true;
    track.style.transition = 'transform 0.5s ease-in-out';
    track.style.transform = `translateX(${-100 * index}%)`;
};

// Funkcja Następny Slajd
const nextSlide = () => {
    if (index >= allSlides.length - 1) return;
    index++;
    moveToSlide();
};

// Funkcja Poprzedni Slajd
const prevSlide = () => {
    if (index <= 0) return;
    index--;
    moveToSlide();
};

// --- KLUCZOWY MOMENT: Magia nieskończoności ---
// Gdy animacja się kończy, sprawdzamy, czy jesteśmy na klonie.
// Jeśli tak - "teleportujemy" użytkownika bez animacji w odpowiednie miejsce.
track.addEventListener('transitionend', () => {
    isTransitioning = false;
    
    // Jeśli jesteśmy na klonie pierwszego slajdu (na samym końcu po prawej)
    if (allSlides[index].id === 'first-clone') {
        track.style.transition = 'none'; // Wyłączamy animację
        index = 1; // Skaczemy do prawdziwego pierwszego slajdu
        track.style.transform = `translateX(${-100 * index}%)`;
    }
    
    // Jeśli jesteśmy na klonie ostatniego slajdu (na samym początku po lewej)
    if (allSlides[index].id === 'last-clone') {
        track.style.transition = 'none'; // Wyłączamy animację
        index = allSlides.length - 2; // Skaczemy do prawdziwego ostatniego slajdu
        track.style.transform = `translateX(${-100 * index}%)`;
    }
});

// Obsługa przycisków
if(prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });
}

// Automatyczne przewijanie
let slideInterval = setInterval(nextSlide, 5000);

function resetTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
}

// Zatrzymanie po najechaniu myszką
carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

carouselContainer.addEventListener('mouseleave', () => {
    slideInterval = setInterval(nextSlide, 5000);
});

// --- Animacje przy przewijaniu (Scroll Reveal) ---

document.addEventListener('DOMContentLoaded', () => {
    
    // Tworzymy obserwatora (Intersection Observer)
    const observerOptions = {
        root: null, // obserwujemy względem okna przeglądarki
        rootMargin: '0px',
        threshold: 0.1 // animacja startuje, gdy 10% elementu pojawi się na ekranie
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Jeśli element wjechał na ekran
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // (Opcjonalnie) Przestań obserwować po animacji (żeby nie animował się ponownie przy przewijaniu w górę)
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Znajdź wszystkie elementy, które mają być animowane
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    // Rozpocznij obserwację każdego z nich
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});