document.addEventListener('DOMContentLoaded', () => {
            const buttons = document.querySelectorAll('.link-button');
            const sections = document.querySelectorAll('.content-section');
            const modal = document.getElementById('image-modal');
            const modalImg = document.getElementById('modal-image');
            const closeBtn = document.querySelector('.close-btn');
            
            buttons.forEach(button => {
                button.addEventListener('click', (e) => {
                    e.preventDefault();

                    buttons.forEach(btn => btn.classList.remove('active'));
                    sections.forEach(sec => sec.classList.remove('active'));

                    const targetId = e.target.getAttribute('data-content');
                    e.target.classList.add('active');
                    document.getElementById(targetId).classList.add('active');
                });
            });

            const galleryImages = document.querySelectorAll('.gallery img, .hobby-gallery img, .creations-gallery img');
            
            galleryImages.forEach(img => {
                img.addEventListener('click', () => {
                    modal.style.display = 'block';
                    modalImg.src = img.src;
                });
            });
            
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        });