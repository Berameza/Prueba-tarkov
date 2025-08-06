// Objeto para almacenar materiales totales y usados
let materials = {
    "Wires": 0,
    "Electric motor": 0,
    "Power cord": 0
};

// Actualiza la lista de materiales en el HTML
function updateMaterialsList() {
    const list = document.getElementById('total-materials');
    list.innerHTML = '';
    for (const [material, count] of Object.entries(materials)) {
        const li = document.createElement('li');
        li.textContent = `${material}: ${count}`;
        list.appendChild(li);
    }
}

// Marcar un nivel como completado y descontar materiales
document.querySelectorAll('.level-btn').forEach(button => {
    button.addEventListener('click', () => {
        const levelMaterials = JSON.parse(button.getAttribute('data-materials'));
        
        // Restar materiales
        for (const [material, count] of Object.entries(levelMaterials)) {
            materials[material] -= count;
        }
        
        // Marcar botón como completado
        button.classList.add('completed');
        button.disabled = true;
        
        // Actualizar lista
        updateMaterialsList();
    });
});

// Inicializar
updateMaterialsList();
