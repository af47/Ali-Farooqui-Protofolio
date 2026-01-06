document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Project filter
const filterButtons = document.querySelector('#project-filter');
const projectItems = document.querySelectorAll('.project-item');

filterButtons.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') {
        return;
    }

    // Set active button
    const activeButton = filterButtons.querySelector('.active');
    activeButton.classList.remove('active');
    e.target.classList.add('active');

    const filter = e.target.dataset.filter;

    projectItems.forEach(item => {
        if (filter === 'all' || item.dataset.company === filter) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});
