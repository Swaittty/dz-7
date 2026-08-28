

const slides = document.querySelectorAll('.block-1, .block-2, .block-3, .block-4, .block-5');

slides.forEach(slide => {
    slide.addEventListener('click', () => {
        if (slide.classList.contains('active')) return;
        document.querySelector('.blocks .active')?.classList.remove('active');
        slide.classList.add('active');
    });
});