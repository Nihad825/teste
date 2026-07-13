
document.querySelectorAll('.toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.dataset.target;
        const box = document.getElementById(target);

        if (box.classList.contains('hidden')) {
            box.classList.remove('hidden');
            btn.textContent = "Masquer";
        } else {
            box.classList.add('hidden');
            btn.textContent = "Afficher";
        }
    });
});


