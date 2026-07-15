const toggleBtn = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
toggleBtn?.addEventListener('click', () => {
	const isHidden = mobileMenu.classList.toggle('hidden');
	toggleBtn.setAttribute('aria-expanded', String(!isHidden));
});
