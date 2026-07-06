// assets/js/main.js
import { SITE } from '../../config.js';

document.addEventListener('DOMContentLoaded', () => {
    renderizarDadosPremium();
    configurarEfeitoHeader();
    inicializarAnimacaoScroll();
});

function renderizarDadosPremium() {
    // Ajustes de Segurança de SEO e Títulos
    document.title = SITE.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', SITE.seo.description);

    // Customização dinâmica das cores de marca corporativa (CSS Variables)
    document.documentElement.style.setProperty('--color-primary', SITE.brand.primary);
    document.documentElement.style.setProperty('--color-dark', SITE.brand.dark);
    document.documentElement.style.setProperty('--color-light', SITE.brand.light);
    document.documentElement.style.setProperty('--font-main', SITE.brand.font);

    document.getElementById('brand-logo').innerHTML = `${SITE.lawyer.name.toUpperCase()}<span>.</span>`;
    document.getElementById('hero-subline').textContent = SITE.lawyer.subline;
    document.getElementById('about-bio').textContent = SITE.lawyer.subline;

    // Lógica inteligente de quebra do título Hero para preservação de Gradiente
    const titleElement = document.getElementById('hero-title');
    if (titleElement) {
        const tagline = SITE.lawyer.tagline;
        if (tagline.includes('.')) {
            const parts = tagline.split('.');
            const firstPart = parts[0] ? parts[0] + '.' : '';
            const secondPart = parts[1] ? parts[1].trim() : '';
            titleElement.innerHTML = `${firstPart} <span>${secondPart}</span>`;
        } else {
            titleElement.textContent = tagline;
        }
    }

    // Imagens dinâmicas
    const heroBg = document.getElementById('hero-bg-img');
    if (heroBg) heroBg.src = SITE.lawyer.photo;
    const aboutImg = document.getElementById('about-img');
    if (aboutImg) aboutImg.src = SITE.lawyer.photo;

    // URLs Inteligentes e Seguras do WhatsApp
    const linkWhats = `https://wa.me/${SITE.whatsapp.phone}?text=${encodeURIComponent(SITE.whatsapp.message)}`;
    document.querySelectorAll('.cta-whatsapp').forEach(el => {
        el.setAttribute('href', linkWhats);
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
    });

    // Renderizar Caixas de Estatísticas (Stats)
    const statsContainer = document.getElementById('stats-container');
    if (statsContainer) {
        statsContainer.innerHTML = '';
        SITE.stats.forEach(st => {
            const statItem = document.createElement('div');
            statItem.className = 'stat';
            statItem.innerHTML = `<strong>${st.value}</strong><span>${st.label}</span>`;
            statsContainer.appendChild(statItem);
        });
    }

    // Renderizar Áreas de Atuação (Serviços com Ícones Jurídicos em Vetor Inline)
    const servicesContainer = document.getElementById('services-container');
    if (servicesContainer) {
        servicesContainer.innerHTML = '';
        const iconesMap = {
            scale: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.2.2-3 1-3 1s-2.8-.8-3-1zM2 16l3-8 3 8c-.2.2-3 1-3 1s-2.8-.8-3-1zM12 3v18M12 7h7M3 7h9"/></svg>`,
            briefcase: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
            shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`
        };

        SITE.services.forEach(sv => {
            const card = document.createElement('div');
            card.className = 'card';
            const svgIcone = iconesMap[sv.icon] || iconesMap['scale'];
            card.innerHTML = `<div class="card__icon">${svgIcone}</div><h3>${sv.title}</h3><p>${sv.desc}</p>`;
            servicesContainer.appendChild(card);
        });
    }

    // RENDERIZAR CARROSSEL DE CASOS DE SUCESSO (SCROLL SNAP)
    const resultsContainer = document.getElementById('results-container');
    if (resultsContainer && SITE.results) {
        resultsContainer.innerHTML = '';

        SITE.results.forEach(res => {
            const resultCard = document.createElement('div');
            resultCard.className = 'result-card';

            resultCard.innerHTML = `
        <h3>${res.title}</h3>
        <div class="result-card__body">
          <p><strong>Desafio:</strong> ${res.desafio}</p>
          <p class="text-success"><strong>Solução MITS:</strong> ${res.solucao}</p>
        </div>
      `;
            resultsContainer.appendChild(resultCard);
        });
    }

    // Renderizar Cards de Planos Comerciais de Assessoria Mensal
    const plansContainer = document.getElementById('plans-container');
    if (plansContainer) {
        plansContainer.innerHTML = '';
        SITE.plans.forEach(pl => {
            const card = document.createElement('div');
            card.className = `card plan ${pl.recommended ? 'plan--featured' : ''}`;

            let badgeHtml = pl.recommended ? `<span class="plan__badge">Mais Recomendado</span>` : '';
            let precoHtml = pl.customPrice ? pl.customPrice : `R$ ${pl.price}<span>/mês</span>`;
            let featuresHtml = '';
            pl.features.forEach(ft => {
                featuresHtml += `
                    <li>
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="icon-check" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        <span>${ft}</span>
                    </li>
                    `;
            });

            card.innerHTML = `
        ${badgeHtml}
        <h3>${pl.name}</h3>
        <div class="plan__price">${precoHtml}</div>
        <ul>${featuresHtml}</ul>
        <a href="${linkWhats}" target="_blank" rel="noopener noreferrer" class="btn ${pl.recommended ? 'btn--primary' : 'btn--ghost'}">Contratar Plano</a>
      `;
            plansContainer.appendChild(card);
        });
    }

    // Renderizar Depoimentos Jurídicos
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
        testimonialsContainer.innerHTML = '';
        SITE.testimonials.forEach(tm => {
            const block = document.createElement('div');
            block.className = 'testimonial';
            block.innerHTML = `<p>"${tm.text}"</p><strong>${tm.name}</strong>`;
            testimonialsContainer.appendChild(block);
        });
    }

    // Renderizar Sanfona de FAQ Accordion Nativo (Máxima Acessibilidade)
    const faqContainer = document.getElementById('faq-container');
    if (faqContainer) {
        faqContainer.innerHTML = '';
        SITE.faq.forEach(fq => {
            const item = document.createElement('details');
            item.innerHTML = `<summary>${fq.q}</summary><p>${fq.a}</p>`;
            faqContainer.appendChild(item);
        });
    }

    // Renderizar Ícones Redes Sociais no Footer
    const socialsContainer = document.getElementById('socials-container');
    if (socialsContainer) {
        socialsContainer.innerHTML = '';
        const socialIconsMap = {
            instagram: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" /></svg>`,
            youtube: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3" /><path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none" /></svg>`,
            tiktok: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3v10a4 4 0 1 1-4-4" /><path d="M15 3a5 5 0 0 0 5 5" /></svg>`
        };

        Object.keys(SITE.social).forEach(key => {
            const url = SITE.social[key];
            if (url) {
                const socialLink = document.createElement('a');
                socialLink.href = url;
                socialLink.target = '_blank';
                socialLink.rel = 'noopener noreferrer';
                socialLink.setAttribute('aria-label', key);
                socialLink.innerHTML = socialIconsMap[key] || '';
                socialsContainer.appendChild(socialLink);
            }
        });
    }

    document.getElementById('footer-year').textContent = new Date().getFullYear();
}

function configurarEfeitoHeader() {
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    });
}

function inicializarAnimacaoScroll() {
    const elementos = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.05 });
    elementos.forEach(el => observer.observe(el));
}