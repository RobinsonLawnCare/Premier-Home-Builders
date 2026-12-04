document.addEventListener('DOMContentLoaded', () => {
    const projectsData = {
        'project-1': {
            title: 'Pinehaven Properties',
            location: 'Island Park, ID',
            photos: [
                // 19 total
                '/assets/Pinehaven/Pinehaven-01.webp',
                '/assets/Pinehaven/Pinehaven-02.webp',
                '/assets/Pinehaven/Pinehaven-03.webp',
                '/assets/Pinehaven/Pinehaven-04.webp',
                '/assets/Pinehaven/Pinehaven-05.webp',
                '/assets/Pinehaven/Pinehaven-06.webp',
                '/assets/Pinehaven/Pinehaven-07.webp',
                '/assets/Pinehaven/Pinehaven-08.webp',
                '/assets/Pinehaven/Pinehaven-09.webp',
                '/assets/Pinehaven/Pinehaven-10.webp',
                '/assets/Pinehaven/Pinehaven-11.webp',
                '/assets/Pinehaven/Pinehaven-12.webp',
                '/assets/Pinehaven/Pinehaven-13.webp',
                '/assets/Pinehaven/Pinehaven-14.webp',
                '/assets/Pinehaven/Pinehaven-15.webp',
                '/assets/Pinehaven/Pinehaven-16.webp',
                '/assets/Pinehaven/Pinehaven-17.webp',
                '/assets/Pinehaven/Pinehaven-18.webp',
                '/assets/Pinehaven/Pinehaven-19.webp'
            ]
        },
        'project-2': {
            title: 'Davies',
            location: 'Rexburg, ID',
            photos: [
                // 27 total
                '/assets/Davies/Davies-01.webp',
                '/assets/Davies/Davies-02.webp',
                '/assets/Davies/Davies-03.webp',
                '/assets/Davies/Davies-04.webp',
                '/assets/Davies/Davies-05.webp',
                '/assets/Davies/Davies-06.webp',
                '/assets/Davies/Davies-07.webp',
                '/assets/Davies/Davies-08.webp',
                '/assets/Davies/Davies-09.webp',
                '/assets/Davies/Davies-10.webp',
                '/assets/Davies/Davies-11.webp',
                '/assets/Davies/Davies-12.webp',
                '/assets/Davies/Davies-13.webp',
                '/assets/Davies/Davies-14.webp',
                '/assets/Davies/Davies-15.webp',
                '/assets/Davies/Davies-16.webp',
                '/assets/Davies/Davies-17.webp',
                '/assets/Davies/Davies-18.webp',
                '/assets/Davies/Davies-19.webp',
                '/assets/Davies/Davies-20.webp',
                '/assets/Davies/Davies-21.webp',
                '/assets/Davies/Davies-22.webp',
                '/assets/Davies/Davies-23.webp',
                '/assets/Davies/Davies-24.webp',
                '/assets/Davies/Davies-25.webp',
                '/assets/Davies/Davies-26.webp',
                '/assets/Davies/Davies-27.webp'
            ]
        },
        'project-3': {
            title: 'Oakhill',
            location: 'Rexburg, ID',
            photos: [
                // 20 total
                '/assets/Oakhill/Oakhill-01.webp',
                '/assets/Oakhill/Oakhill-02.webp',
                '/assets/Oakhill/Oakhill-03.webp',
                '/assets/Oakhill/Oakhill-04.webp',
                '/assets/Oakhill/Oakhill-05.webp',
                '/assets/Oakhill/Oakhill-06.webp',
                '/assets/Oakhill/Oakhill-07.webp',
                '/assets/Oakhill/Oakhill-08.webp',
                '/assets/Oakhill/Oakhill-09.webp',
                '/assets/Oakhill/Oakhill-10.webp',
                '/assets/Oakhill/Oakhill-11.webp',
                '/assets/Oakhill/Oakhill-12.webp',
                '/assets/Oakhill/Oakhill-13.webp',
                '/assets/Oakhill/Oakhill-14.webp',
                '/assets/Oakhill/Oakhill-15.webp',
                '/assets/Oakhill/Oakhill-16.webp',
                '/assets/Oakhill/Oakhill-17.webp',
                '/assets/Oakhill/Oakhill-18.webp',
                '/assets/Oakhill/Oakhill-19.webp',
                '/assets/Oakhill/Oakhill-20.webp'
            ]
        },
        'project-4': {
            title: 'Packard',
            location: 'Rexburg, ID',
            photos: [
                // 14 total
                '/assets/Packard/Packard-01.webp',
                '/assets/Packard/Packard-02.webp',
                '/assets/Packard/Packard-03.webp',
                '/assets/Packard/Packard-04.webp',
                '/assets/Packard/Packard-05.webp',
                '/assets/Packard/Packard-06.webp',
                '/assets/Packard/Packard-07.webp',
                '/assets/Packard/Packard-08.webp',
                '/assets/Packard/Packard-09.webp',
                '/assets/Packard/Packard-10.webp',
                '/assets/Packard/Packard-11.webp',
                '/assets/Packard/Packard-12.webp',
                '/assets/Packard/Packard-13.webp',
                '/assets/Packard/Packard-14.webp'
            ]
        },
        'project-5': {
            title: 'Menan Butte Custom',
            location: 'Menan, ID',
            photos: [
                '/assets/Home5/Home5-01.webp',
                '/assets/Home5/Home5-02.webp',
                '/assets/Home5/Home5-03.webp'
            ]
        },
        'project-6': {
            title: 'South Fork Timber Home',
            location: 'Swan Valley, ID',
            photos: [
                '/assets/Home6/Home6-01.webp',
                '/assets/Home6/Home6-02.webp',
                '/assets/Home6/Home6-03.webp',
                '/assets/Home6/Home6-04.webp'
            ]
        }
    };

    const dialog = document.getElementById('project-dialog');
    const closeBtn = document.getElementById('dialog-close');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const titleEl = document.getElementById('dialog-title');
    const locationEl = document.getElementById('dialog-location');
    const imgEl = document.getElementById('carousel-img');
    const counterEl = document.getElementById('dialog-counter');
    const thumbsEl = document.getElementById('carousel-thumbs');
    const tiles = document.querySelectorAll('.project-tile');

    let activeProject = null;
    let currentIndex = 0;
    let lastTrigger = null;

    function renderSlide(index) {
        if (!activeProject) return;
        const total = activeProject.photos.length;
        currentIndex = (index + total) % total;
        const photoSrc = activeProject.photos[currentIndex];

        imgEl.src = photoSrc;
        imgEl.alt = `${activeProject.title} — photo ${currentIndex + 1} of ${total}`;
        counterEl.textContent = `${currentIndex + 1} / ${total}`;

        const thumbButtons = thumbsEl.querySelectorAll('.thumb-btn');
        thumbButtons.forEach((btn, idx) => {
            btn.classList.toggle('active', idx === currentIndex);
            btn.setAttribute('aria-selected', idx === currentIndex ? 'true' : 'false');
        });
    }

    function openProject(projectId, triggerEl = null) {
        const project = projectsData[projectId];
        if (!project || !project.photos.length) return;

        activeProject = project;
        lastTrigger = triggerEl;
        titleEl.textContent = project.title;
        locationEl.textContent = project.location;

        thumbsEl.innerHTML = '';
        project.photos.forEach((photoSrc, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'thumb-btn';
            btn.setAttribute('role', 'tab');
            btn.setAttribute('aria-label', `View photo ${idx + 1}`);
            btn.innerHTML = `<img src="${photoSrc}" alt="" loading="lazy">`;
            btn.addEventListener('click', () => renderSlide(idx));
            thumbsEl.appendChild(btn);
        });

        renderSlide(0);
        dialog.showModal();
        document.body.style.overflow = 'hidden';
    }

    function closeGallery() {
        if (!dialog.open) return;
        dialog.close();
        document.body.style.overflow = '';
        if (lastTrigger) lastTrigger.focus();
    }

    tiles.forEach((tile) => {
        tile.addEventListener('click', () => {
            openProject(tile.dataset.project, tile);
        });
    });

    prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
    closeBtn.addEventListener('click', closeGallery);

    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            closeGallery();
        }
    });

    dialog.addEventListener('close', () => {
        document.body.style.overflow = '';
    });

    document.addEventListener('keydown', (e) => {
        if (!dialog.open) return;
        if (e.key === 'ArrowLeft') {
            renderSlide(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            renderSlide(currentIndex + 1);
        }
    });

    let touchStartX = 0;
    imgEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    imgEl.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
            renderSlide(diff > 0 ? currentIndex - 1 : currentIndex + 1);
        }
    }, { passive: true });

    const initialHash = window.location.hash.replace('#', '');
    if (initialHash && projectsData[initialHash]) {
        openProject(initialHash);
    }
});