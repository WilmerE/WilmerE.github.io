// ===================================
// MODERN SKILLS MANAGEMENT
// ===================================

// Skills data with modern ES6 structure
const skillsData = {
	diseño: [
		{ nombre: 'Photoshop', dominio: 90 },
		{ nombre: 'Illustrator', dominio: 85 },
		{ nombre: 'After Effects', dominio: 80 },
		{ nombre: 'Blender', dominio: 80 }
	],
	backend: [
		{ nombre: 'Java', dominio: 75 },
		{ nombre: 'Python', dominio: 80 },
		{ nombre: 'PHP', dominio: 90 },
		{ nombre: 'C++', dominio: 75 }
	],
	frontend: [
		{ nombre: 'HTML', dominio: 90 },
		{ nombre: 'JavaScript', dominio: 85 },
		{ nombre: 'CSS', dominio: 90 },
		{ nombre: 'jQuery', dominio: 85 }
	],
	datos: [
		{
			nombre: 'Administración SQL (DBA)', dominio: 80, superior: true,
			herramientas: ['MySQL', 'SQLite', 'PostgreSQL', 'MariaDB']
		},
		{
			nombre: 'Plataformas en la nube', dominio: 70,
			herramientas: ['Firebase', 'Supabase']
		}
	]
};

// ===================================
// SKILLS DISPLAY CLASS
// ===================================
class SkillsManager {
	constructor() {
		this.currentCategory = 'diseño';
		this.skillsGrid = document.getElementById('skills-grid');
		this.skillTabs = document.querySelectorAll('.skill-tab');
		this.init();
	}

	init() {
		this.setupTabs();
		this.displaySkills(this.currentCategory);
	}

	setupTabs() {
		this.skillTabs.forEach(tab => {
			tab.setAttribute('aria-pressed', String(tab.dataset.category === this.currentCategory));
			tab.addEventListener('click', (e) => {
				this.handleTabClick(e.currentTarget);
			});
		});
	}

	handleTabClick(tab) {
		const category = tab.dataset.category;
		
		// Update active tab
		if (category === this.currentCategory) return;
		this.skillTabs.forEach(item => {
			item.classList.toggle('active', item === tab);
			item.setAttribute('aria-pressed', String(item === tab));
		});
		
		// Update skills display
		this.currentCategory = category;
		this.displaySkills(category);
	}

	displaySkills(category) {
		const skills = skillsData[category];
		
		// Fade out current skills
		this.skillsGrid.style.opacity = '0';
		
		clearTimeout(this.pendingDisplay);
		this.pendingDisplay = setTimeout(() => {
			// Clear current skills
			this.skillsGrid.innerHTML = '';
			
			// Create skill cards
			skills.forEach((skill, index) => {
				const card = this.createSkillCard(skill, index);
				this.skillsGrid.appendChild(card);
			});
			
			// Fade in new skills
			this.skillsGrid.style.opacity = '1';
			
			// Animate cards with stagger effect
			this.animateCards();
		}, 300);
	}

	createSkillCard(skill, index) {
		const card = document.createElement('div');
		card.className = skill.herramientas ? 'skill-card skill-group' : 'skill-card';
		const tools = skill.herramientas
			? '<ul class="skill-tools">' + skill.herramientas.map(name => '<li>' + name + '</li>').join('') + '</ul>'
			: '';
		const level = skill.superior ? 'Más del ' + skill.dominio + ' %' : skill.dominio + ' %';
		card.style.transitionDelay = `${index * 0.1}s`;
		
		card.innerHTML = `
			<div class="skill-name">${skill.nombre}</div>
			${tools}
			<div class="skill-bar" aria-hidden="true">
				<div class="skill-progress" data-progress="${skill.dominio}"></div>
			</div>
			<span class="skill-percentage">${level}</span>
		`;
		
		return card;
	}

	animateCards() {
		const cards = this.skillsGrid.querySelectorAll('.skill-card');
		const progressBars = this.skillsGrid.querySelectorAll('.skill-progress');
		
		setTimeout(() => {
			cards.forEach(card => {
				card.classList.add('visible');
			});
			
			// Animate progress bars
			progressBars.forEach(bar => {
				const progress = bar.dataset.progress;
				bar.style.width = `${progress}%`;
			});
		}, 50);
	}
}

// ===================================
// SMOOTH SCROLL ENHANCEMENT
// ===================================
class SmoothScroll {
	constructor() {
		this.init();
	}

	init() {
		document.querySelectorAll('a[href^="#"]:not(.clients-next)').forEach(anchor => {
			anchor.addEventListener('click', (e) => {
				e.preventDefault();
				const targetId = anchor.getAttribute('href');
				
				if (targetId === '#') return;
				
				const targetElement = document.querySelector(targetId);
				
				if (targetElement) {
					const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar
					
					window.scrollTo({ top: offsetTop });
				}
			});
		});
	}
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================
class AnimationObserver {
	constructor() {
		this.observerOptions = {
			threshold: 0.1,
			rootMargin: '0px 0px -50px 0px'
		};
		this.init();
	}

	init() {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('visible');
					observer.unobserve(entry.target);
				}
			});
		}, this.observerOptions);

		// Observe elements
		const elementsToAnimate = document.querySelectorAll(
			'.project-card, .skill-card, .stat, .contact-item'
		);
		
		elementsToAnimate.forEach(el => observer.observe(el));
	}
}

// ===================================
// NAVBAR SCROLL BEHAVIOR
// ===================================
class NavbarController {
	constructor() {
		this.navbar = document.querySelector('.navbar');
		this.sections = [...this.navbar.querySelectorAll('.nav-menu a')].reverse()
			.map(link => ({ link, section: document.querySelector(link.hash) }));
		this.lastScroll = 0;
		this.init();
	}

	init() {
		this.handleScroll();
		window.addEventListener('scroll', () => this.handleScroll(), { passive: true });
	}

	handleScroll() {
		const currentScroll = window.pageYOffset;
		const active = this.sections.find(({ section }) => section.offsetTop <= currentScroll + 100)?.link;
		if (active !== this.active) {
			this.active?.removeAttribute('aria-current');
			active?.setAttribute('aria-current', 'location');
			this.active = active;
		}
		
		if (currentScroll <= 0) {
			this.lastScroll = 0;
			this.navbar.classList.remove('scroll-up');
			this.navbar.classList.remove('scroll-down');
			return;
		}
		
		if (currentScroll > this.lastScroll && !this.navbar.classList.contains('scroll-down')) {
			// Scrolling down
			this.navbar.classList.remove('scroll-up');
			this.navbar.classList.add('scroll-down');
		} else if (currentScroll < this.lastScroll && this.navbar.classList.contains('scroll-down')) {
			// Scrolling up
			this.navbar.classList.remove('scroll-down');
			this.navbar.classList.add('scroll-up');
		}
		
		this.lastScroll = currentScroll;
	}
}

// ===================================
// MOBILE MENU
// ===================================
class MobileMenu {
	constructor() {
		this.menuToggle = document.querySelector('.menu-toggle');
		this.navMenu = document.querySelector('.nav-menu');
		this.init();
	}

	init() {
		if (!this.menuToggle || !this.navMenu) return;

		this.menuToggle.addEventListener('click', () => this.toggleMenu());
		
		// Close menu when clicking on links
		this.navMenu.querySelectorAll('a').forEach(link => {
			link.addEventListener('click', () => this.closeMenu());
		});
		
		// Close menu when clicking outside
		document.addEventListener('click', (e) => {
			if (!this.navMenu.contains(e.target) && !this.menuToggle.contains(e.target)) {
				this.closeMenu();
			}
		});
	}

	toggleMenu() {
		this.navMenu.classList.toggle('active');
		this.menuToggle.classList.toggle('active');
		
		const isExpanded = this.menuToggle.classList.contains('active');
		this.menuToggle.setAttribute('aria-expanded', isExpanded);
	}

	closeMenu() {
		this.navMenu.classList.remove('active');
		this.menuToggle.classList.remove('active');
		this.menuToggle.setAttribute('aria-expanded', 'false');
	}
}

// ===================================
// CONTACT FORM HANDLER
// ===================================
class ContactForm {
	constructor() {
		this.form = document.getElementById('contactForm');
		this.init();
	}

	init() {
		if (!this.form) return;

		this.form.addEventListener('submit', (e) => this.handleSubmit(e));
	}

	async handleSubmit(e) {
		e.preventDefault();
		
		const submitButton = this.form.querySelector('button[type="submit"]');
		const originalText = submitButton.textContent;
		
		// Disable button and show loading state
		submitButton.disabled = true;
		submitButton.textContent = 'Enviando...';
		
		try {
			const formData = new FormData(this.form);
			const response = await fetch(this.form.action, {
				method: 'POST',
				body: formData,
				headers: {
					'Accept': 'application/json'
				}
			});
			
			if (response.ok) {
				this.showMessage('¡Mensaje enviado con éxito! Te responderé pronto.', 'success');
				this.form.reset();
			} else {
				const data = await response.json();
				if (data.errors) {
					this.showMessage('Error al enviar el mensaje. Por favor, intenta de nuevo.', 'error');
				}
			}
		} catch (error) {
			this.showMessage('Error de conexión. Verifica tu internet e intenta nuevamente.', 'error');
		} finally {
			// Re-enable button
			submitButton.disabled = false;
			submitButton.textContent = originalText;
		}
	}

	showMessage(message, type = 'success') {
		// Remove any existing messages
		const existingMessage = this.form.querySelector('.form-message');
		if (existingMessage) {
			existingMessage.remove();
		}
		
		// Create message element
		const messageEl = document.createElement('div');
		messageEl.className = `form-message form-message-${type}`;
		messageEl.textContent = message;
		messageEl.setAttribute('role', type === 'success' ? 'status' : 'alert');

		// Insert after form
		this.form.appendChild(messageEl);
		
		// Remove after 5 seconds
		setTimeout(() => {
			messageEl.style.opacity = '0';
			messageEl.style.transition = 'opacity 0.3s ease-out';
			setTimeout(() => messageEl.remove(), 300);
		}, 5000);
	}
}

// ===================================
// CLIENTES
// ===================================
class ClientsView {
	constructor(section) {
		this.section = section;
		this.viewport = section.querySelector('.clients-viewport');
		this.orbit = section.querySelector('.clients-orbit-container');
		this.controls = section.querySelector('.clients-controls');
		this.zoom = this.controls.querySelector('output');
		this.zoomIn = this.controls.querySelector('[data-action="in"]');
		this.zoomOut = this.controls.querySelector('[data-action="out"]');
		this.pointers = new Map();
		this.x = 0;
		this.y = 0;
		this.scale = 1;

		this.controls.hidden = false;
		this.viewport.classList.add('is-interactive');
		this.controls.addEventListener('click', event => {
			const button = event.target.closest('button');
			if (button) this.runAction(button.dataset.action);
		});
		this.viewport.addEventListener('keydown', event => this.onKey(event));
		this.viewport.addEventListener('pointerdown', event => this.start(event));
		this.viewport.addEventListener('pointermove', event => this.move(event));
		const release = event => {
			this.pointers.delete(event.pointerId);
			if (!this.pointers.size) this.viewport.classList.remove('is-dragging');
		};
		for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
			this.viewport.addEventListener(type, release);
		}
		this.viewport.addEventListener('click', event => {
			if (this.dragged && event.detail) event.preventDefault();
		});
		this.viewport.addEventListener('focusin', event => {
			const link = event.target;
			if (!link.matches('.client-link:focus-visible')) return;
			const rect = link.getBoundingClientRect();
			const view = this.viewport.getBoundingClientRect();
			if (rect.left < view.left || rect.right > view.right || rect.top < view.top || rect.bottom > view.bottom) {
				this.runAction('reset');
			}
		});
		new ResizeObserver(([entry]) => {
			this.width = entry.contentRect.width;
			this.height = entry.contentRect.height;
			this.render();
		}).observe(this.orbit);
		new IntersectionObserver(([entry]) => {
			this.section.classList.toggle('is-offscreen', !entry.isIntersecting);
		}).observe(this.viewport);
	}

	render() {
		// Mantener una parte del grupo al alcance incluso al arrastrar hasta un borde.
		const limitX = (this.width ?? this.orbit.offsetWidth) * this.scale * 0.32;
		const limitY = (this.height ?? this.orbit.offsetHeight) * this.scale * 0.32;
		this.x = Math.max(-limitX, Math.min(limitX, this.x));
		this.y = Math.max(-limitY, Math.min(limitY, this.y));
		this.orbit.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.scale})`;
		this.viewport.classList.toggle('is-zoomed', this.scale > 1);
		const label = Math.round(this.scale * 100) + '%';
		if (this.zoom.value !== label) this.zoom.value = label;
		this.zoomIn.disabled = this.scale >= 2.5;
		this.zoomOut.disabled = this.scale <= 0.6;
	}

	// Punto de referencia en coordenadas relativas al centro de la vista.
	setZoom(scale, x = 0, y = 0) {
		const next = Math.max(0.6, Math.min(2.5, scale));
		this.x = x + (this.x - x) * next / this.scale;
		this.y = y + (this.y - y) * next / this.scale;
		this.scale = next;

		// El navegador no tiene en cuenta las transformaciones al elegir un srcset.
		if (next > 1.25 && !this.zoomImagesReady) {
			this.zoomImagesReady = true;
			this.orbit.querySelectorAll('img').forEach(img => {
				img.sizes = '(max-width: 800px) 55vw, min(30vw, 432px)';
			});
		}
	}

	runAction(action) {
		switch (action) {
			case 'in': this.setZoom((Math.round(this.scale * 100) + 20) / 100); break;
			case 'out': this.setZoom((Math.round(this.scale * 100) - 20) / 100); break;
			case 'reset':
				this.x = this.y = 0;
				this.scale = 1;
				break;
			case 'motion': {
				const paused = this.section.classList.toggle('is-paused');
				const button = this.controls.querySelector('[data-action="motion"]');
				button.title = paused ? 'Reanudar animación' : 'Pausar animación';
				button.setAttribute('aria-label', button.title);
				return;
			}
			case 'ArrowLeft': this.x -= 32; break;
			case 'ArrowRight': this.x += 32; break;
			case 'ArrowUp': this.y -= 32; break;
			case 'ArrowDown': this.y += 32; break;
		}
		this.render();
	}

	onKey(event) {
		if (event.ctrlKey || event.metaKey || event.altKey) return;
		const keys = { '+': 'in', '=': 'in', '-': 'out', '0': 'reset' };
		const action = keys[event.key] || (event.key.startsWith('Arrow') && event.key);
		if (!action) return;
		event.preventDefault();
		this.runAction(action);
	}

	start(event) {
		if (event.button !== 0 || this.pointers.size >= 2) return;
		// Capturar sobre el enlace original para conservar la navegación con un toque.
		event.target.setPointerCapture(event.pointerId);
		this.dragged = this.pointers.size > 0;
		this.pointers.set(event.pointerId, event);
	}

	move(event) {
		const previous = this.pointers.get(event.pointerId);
		if (!previous) return;
		const dx = event.clientX - previous.clientX;
		const dy = event.clientY - previous.clientY;
		if (!this.dragged && Math.hypot(dx, dy) < 5) return;

		// Un dedo mueve los logos en horizontal. El navegador gestiona el scroll vertical.
		const singleTouch = event.pointerType === 'touch' && this.pointers.size === 1;
		if (singleTouch && !this.dragged && Math.abs(dy) >= Math.abs(dx)) return;

		this.dragged = true;
		this.viewport.classList.add('is-dragging');
		if (this.pointers.size === 2) {
			const other = [...this.pointers.values()].find(point => point !== previous);
			const distance = point => Math.hypot(point.clientX - other.clientX, point.clientY - other.clientY);
			const view = this.viewport.getBoundingClientRect();
			this.setZoom(
				this.scale * distance(event) / Math.max(distance(previous), 1),
				(previous.clientX + other.clientX - view.width) / 2 - view.left,
				(previous.clientY + other.clientY - view.height) / 2 - view.top
			);
		}
		this.x += dx / this.pointers.size;
		if (!singleTouch) this.y += dy / this.pointers.size;
		this.pointers.set(event.pointerId, event);
		this.render();
	}
}

// ===================================
// INITIALIZE ALL MODULES
// =================================== */
document.addEventListener('DOMContentLoaded', () => {
	// Initialize all modules
	new SkillsManager();
	new SmoothScroll();
	new AnimationObserver();
	new NavbarController();
	new MobileMenu();
	new ContactForm();
	new ClientsView(document.getElementById('clientes'));
	
	console.log('✅ Portfolio initialized successfully!');
});

// ===================================
// EXPORT FOR TESTING (optional)
// ===================================
if (typeof module !== 'undefined' && module.exports) {
	module.exports = {
		SkillsManager,
		SmoothScroll,
		AnimationObserver,
		NavbarController,
		MobileMenu,
		ContactForm,
		ClientsView
	};
}
