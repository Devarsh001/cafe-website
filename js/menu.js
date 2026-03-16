// Menu Filtering Functionality
document.addEventListener("DOMContentLoaded", () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');
    const itemsCount = document.getElementById('items-count');

    function filterItems(filterValue) {
        let visibleCount = 0;
        
        menuItems.forEach(item => {
            const category = item.dataset.category;
            const tags = item.dataset.tags || '';
            
            let shouldShow = false;
            
            if (filterValue === 'all') {
                shouldShow = true;
            } else if (filterValue === 'bestseller') {
                shouldShow = tags.includes('bestseller');
            } else if (filterValue === 'special') {
                shouldShow = tags.includes('special');
            } else {
                shouldShow = category === filterValue;
            }
            
            if (shouldShow) {
                item.style.display = 'block';
                gsap.fromTo(item, 
                    { opacity: 0, scale: 0.9 },
                    { opacity: 1, scale: 1, duration: 0.3 }
                );
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        if (itemsCount) {
            itemsCount.textContent = `Showing ${visibleCount} items`;
        }

        // Update button states
        filterBtns.forEach(btn => {
            const btnFilter = btn.dataset.filter;
            if (btnFilter === filterValue) {
                btn.classList.remove('bg-coffee-100', 'text-coffee-700');
                btn.classList.add('bg-coffee-600', 'text-cream');
            } else {
                btn.classList.remove('bg-coffee-600', 'text-cream');
                btn.classList.add('bg-coffee-100', 'text-coffee-700');
            }
        });
    }

    // Add click handlers
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterItems(filter);
        });
    });



    // Initialize
    filterItems('all');
});