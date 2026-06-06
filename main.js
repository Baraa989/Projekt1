// main.js - Common logic for Freaky Fashion

async function loadMenu() {
    const navUl = document.querySelector('.main-nav ul');
    if (!navUl) return;

    try {
        const response = await fetch('/api/categories');
        const categories = await response.json();

        // Clear existing static items if needed or just add to them
        // For "Add, not change", maybe we just keep static items and add new ones?
        // But user wants dynamic menu. I'll replace the static list items.
        navUl.innerHTML = categories.map(cat => `<li><a href="#">${cat.name}</a></li>`).join('');
    } catch (err) {
        console.error('Failed to load menu:', err);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadMenu();
    
    // Add search form functionality to existing search inputs
    const searchInputs = document.querySelectorAll('.search-input');
    searchInputs.forEach(input => {
        const form = input.closest('form');
        if (!form) {
            // Wrap in form if not already
            const newForm = document.createElement('form');
            newForm.action = 'search.html';
            newForm.method = 'GET';
            input.parentNode.replaceChild(newForm, input);
            newForm.appendChild(input);
        }
    });
});
