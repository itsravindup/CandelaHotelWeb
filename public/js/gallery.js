/* 
    Candela Hotel - Gallery Dynamic Loading
*/

async function loadGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (!galleryGrid) return;

    try {
        const response = await fetch('data/gallery.json');
        const data = await response.json();

        galleryGrid.innerHTML = data.map(item => `
            <div class="gallery-item" data-category="${item.category}" data-aos="fade-up">
                <div class="img-zoom">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                </div>
                <div class="gallery-info">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join('');

    } catch (error) {
        console.error('Error loading gallery:', error);
    }
}

document.addEventListener('DOMContentLoaded', loadGallery);
