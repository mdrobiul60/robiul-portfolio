// ওয়েবসাইট লোড হওয়ার পর সবকিছু শুরু হবে
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. নেভিগেশন বার স্ক্রল ইফেক্ট
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. মোবাইল মেনু টগল
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 3. নেভিগেশন লিংকে ক্লিক করলে মেনু বন্ধ হবে
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 4. টাইপিং ইফেক্ট
    const typedTextSpan = document.querySelector('.typed-text');
    const cursorSpan = document.querySelector('.cursor');
    
    const textArray = ['a Web Developer', 'a Designer', 'a Problem Solver', 'Robiul'];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 1000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            cursorSpan.classList.remove('typing');
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains('typing')) cursorSpan.classList.add('typing');
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            cursorSpan.classList.remove('typing');
            textArrayIndex++;
            if(textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }

    if(textArray.length) setTimeout(type, newTextDelay + 250);

    // 5. কাউন্টার অ্যানিমেশন
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    function startCounters() {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = parseInt(counter.getAttribute('data-target'));
                const count = parseInt(counter.innerText);
                const increment = Math.trunc(target / speed);

                if (count < target) {
                    counter.innerText = count + increment;
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // 6. স্ক্রল করলে কাউন্টার চালু হবে
    const aboutSection = document.querySelector('.about');
    let counterStarted = false;

    window.addEventListener('scroll', function() {
        const sectionPos = aboutSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;

        if (sectionPos < screenPos && !counterStarted) {
            startCounters();
            counterStarted = true;
        }
    });

    // 7. স্কিল প্রগ্রেস বার অ্যানিমেশন
    const progressBars = document.querySelectorAll('.progress');
    
    function startProgressBars() {
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress;
        });
    }

    let progressStarted = false;
    window.addEventListener('scroll', function() {
        const skillsSection = document.querySelector('.skills');
        if (skillsSection) {
            const sectionPos = skillsSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight / 1.3;

            if (sectionPos < screenPos && !progressStarted) {
                startProgressBars();
                progressStarted = true;
            }
        }
    });

    // 8. পোর্টফোলিও ফিল্টার
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Active class পরিবর্তন
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            // ফিল্টার কাজ
            const filterValue = button.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // 9. টেস্টিমোনিয়াল স্লাইডার
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    window.showSlide = function(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    };

    // অটো স্লাইড
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);

    // 10. ফর্ম ভ্যালিডেশন
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // নাম ভ্যালিডেশন
            const nameInput = document.getElementById('name');
            const nameError = nameInput.nextElementSibling;
            
            if (nameInput.value.trim() === '') {
                nameInput.classList.add('error');
                nameError.textContent = 'নাম দিন';
                isValid = false;
            } else {
                nameInput.classList.remove('error');
                nameError.textContent = '';
            }
            
            // ইমেইল ভ্যালিডেশন
            const emailInput = document.getElementById('email');
            const emailError = emailInput.nextElementSibling;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailRegex.test(emailInput.value)) {
                emailInput.classList.add('error');
                emailError.textContent = 'সঠিক ইমেইল দিন';
                isValid = false;
            } else {
                emailInput.classList.remove('error');
                emailError.textContent = '';
            }
            
            // মেসেজ ভ্যালিডেশন
            const messageInput = document.getElementById('message');
            const messageError = messageInput.nextElementSibling;
            
            if (messageInput.value.trim() === '') {
                messageInput.classList.add('error');
                messageError.textContent = 'মেসেজ লিখুন';
                isValid = false;
            } else {
                messageInput.classList.remove('error');
                messageError.textContent = '';
            }
            
            // ফর্ম স্ট্যাটাস দেখানো
            const formStatus = document.getElementById('formStatus');
            
            if (isValid) {
                formStatus.textContent = 'মেসেজ পাঠানো হয়েছে!';
                formStatus.className = 'form-status success';
                contactForm.reset();
                
                // 3 সেকেন্ড পর মেসেজ মুছে ফেলা
                setTimeout(() => {
                    formStatus.textContent = '';
                    formStatus.className = 'form-status';
                }, 3000);
            } else {
                formStatus.textContent = 'দয়া করে সব তথ্য ঠিকভাবে দিন';
                formStatus.className = 'form-status error';
            }
        });
    }

    // 11. ব্যাক টু টপ বাটন
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 12. AOS ইনিশিয়ালাইজ (অ্যানিমেশন)
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
});
// 🔥 Infinite coding background
const codeBg = document.querySelector('.code-bg');

const codeLines = [
  "const dev = 'Robiul';",
  "function code() { return true; }",
  "console.log('Hello World');",
  "HTML CSS JS React",
  "let x = 10;",
  "if(x > 5){ console.log('OK'); }",
  "0101010101010101",
  "while(true){ code(); }"
];

function createCodeLine() {
  const span = document.createElement('span');
  span.innerText = codeLines[Math.floor(Math.random() * codeLines.length)];

  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = (5 + Math.random() * 5) + "s";

  codeBg.appendChild(span);

  setTimeout(() => {
    span.remove();
  }, 10000);
}

// continuous loop
setInterval(createCodeLine, 200);