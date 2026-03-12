document.addEventListener('DOMContentLoaded', () => {

    // --- Início: Script da Splash Screen ---
    const splashScreen = document.getElementById('splash-screen');
    const body = document.body;

    window.addEventListener('load', () => {
        // Aguarda um pouco para a animação da logo terminar e depois some
        setTimeout(() => {
            if (splashScreen) {
                splashScreen.classList.add('hidden');
            }
            body.classList.remove('loading');
        }, 500); // Meio segundo de delay
    });
    // --- Fim: Script da Splash Screen ---


    // Script para animação de scroll suave
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 100) {
                el.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Revela elementos já visíveis no carregamento

    // Script para o acordeão do FAQ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Fecha todos os outros itens antes de abrir o novo
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('open');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Abre ou fecha o item clicado
            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                item.classList.remove('open');
                answer.style.maxHeight = null;
            }
        });
    });

    // --- Início: Script do Lazy Load do Vídeo ---
    const videoContainer = document.querySelector('.video-embed-container');

    if (videoContainer) {
        const videoId = videoContainer.getAttribute('data-video-id');
        if (videoId) {
            // Define a thumbnail como background
            const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
            videoContainer.style.backgroundImage = `url('${thumbnailUrl}')`;

            // Adiciona o listener de clique
            videoContainer.addEventListener('click', () => {
                const iframe = document.createElement('iframe');
                iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`);
                iframe.setAttribute('title', 'Demonstração do App PromoChats');
                iframe.setAttribute('frameborder', '0');
                iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
                iframe.setAttribute('allowfullscreen', '');

                // Limpa o container e adiciona o iframe
                videoContainer.innerHTML = '';
                videoContainer.appendChild(iframe);
            }, { once: true }); // O evento só dispara uma vez
        }
    }
    // --- Fim: Script do Lazy Load do Vídeo ---

});

