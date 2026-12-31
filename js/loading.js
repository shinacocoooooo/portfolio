const loading = document.querySelector(".loader__container");

window.addEventListener('load', () => {
    loading.animate(
        {
            opacity: [1, 0],
            visibility: 'hidden',
        },
        {
            duration: 3000,
            delay: 1200,
            easing: 'ease',
            fill: 'forwards',
        }
    );
});