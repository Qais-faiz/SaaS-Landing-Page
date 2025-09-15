// Mobile menu toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuButton && mobileMenu) {
	mobileMenuButton.addEventListener('click', () => {
		mobileMenu.classList.toggle('hidden');
	});
}

// Smooth scroll for nav links
const navLinks = document.querySelectorAll('a.nav-link, header a[href^="#"], footer a[href^="#"], a[href^="#cta"]');
navLinks.forEach(link => {
	link.addEventListener('click', (e) => {
		const href = link.getAttribute('href');
		if (href && href.startsWith('#')) {
			e.preventDefault();
			const target = document.querySelector(href);
			if (target) {
				window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
				mobileMenu?.classList.add('hidden');
			}
		}
	});
});

// Pricing toggle
const billingToggle = document.getElementById('billing-toggle');
const priceEls = document.querySelectorAll('.price');
function updatePrices() {
	const yearly = billingToggle?.checked;
	priceEls.forEach(el => {
		const monthly = el.getAttribute('data-monthly');
		const yearlyVal = el.getAttribute('data-yearly');
		el.textContent = yearly ? (yearlyVal || '') : (monthly || '');
	});
}
if (billingToggle) {
	billingToggle.addEventListener('change', updatePrices);
	updatePrices();
}

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
	const trigger = item.querySelector('.faq-trigger');
	const content = item.querySelector('.faq-content');
	if (!trigger || !content) return;
	trigger.addEventListener('click', () => {
		const isHidden = content.classList.contains('hidden');
		// Close others
		faqItems.forEach(other => {
			if (other !== item) {
				const c = other.querySelector('.faq-content');
				const i = other.querySelector('svg');
				c?.classList.add('hidden');
				i?.classList.remove('rotate-180');
			}
		});
		content.classList.toggle('hidden');
		const icon = item.querySelector('svg');
		icon?.classList.toggle('rotate-180', !isHidden);
	});
});

// Testimonials carousel
const carouselTrack = document.getElementById('carousel-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dotsContainer = document.getElementById('carousel-dots');
let slideIndex = 0;
let slideCount = 0;
let autoTimer = null;

function initCarousel() {
	if (!carouselTrack) return;
	slideCount = carouselTrack.children.length;
	if (dotsContainer) {
		dotsContainer.innerHTML = '';
		for (let i = 0; i < slideCount; i++) {
			const dot = document.createElement('button');
			dot.className = 'h-2.5 w-2.5 rounded-full bg-neutral-300 data-[active=true]:bg-primary-600';
			dot.setAttribute('aria-label', `Slide ${i + 1}`);
			dot.dataset.index = String(i);
			dot.addEventListener('click', () => goToSlide(i));
			dotsContainer.appendChild(dot);
		}
	}
	goToSlide(0);
	startAuto();
}

function goToSlide(index) {
	if (!carouselTrack) return;
	slideIndex = (index + slideCount) % slideCount;
	const offset = -slideIndex * carouselTrack.clientWidth;
	carouselTrack.style.transform = `translateX(${offset}px)`;
	[...dotsContainer?.children || []].forEach((d, i) => d.setAttribute('data-active', String(i === slideIndex)));
	resetAuto();
}

function nextSlide() { goToSlide(slideIndex + 1); }
function prevSlide() { goToSlide(slideIndex - 1); }

function startAuto() { autoTimer = setInterval(nextSlide, 5000); }
function resetAuto() { if (autoTimer) { clearInterval(autoTimer); startAuto(); } }

nextBtn?.addEventListener('click', nextSlide);
prevBtn?.addEventListener('click', prevSlide);
window.addEventListener('resize', () => goToSlide(slideIndex));

initCarousel();
