const formulario = document.getElementById('formulario');
const lista = document.getElementById('lista');
const inputNombre = document.getElementById('nombre');

let nombres = JSON.parse(localStorage.getItem('nombres')) || [];
let indiceEditando = -1;

function guardarNombres() {
    localStorage.setItem('nombres', JSON.stringify(nombres));
}

function renderizarNombres() {
    lista.innerHTML = '';
    nombres.forEach((nombre, index) => {
        const li = document.createElement('li');

        const spanNombre = document.createElement('span');
        spanNombre.textContent = nombre;
        li.appendChild(spanNombre);

        const btnEditar = document.createElement('button');
        btnEditar.textContent = 'Editar';
        btnEditar.style.marginLeft = '10px';
        btnEditar.addEventListener('click', () => {
            inputNombre.value = nombre;
            indiceEditando = index;
            formulario.querySelector('button[type="submit"]').textContent = 'Guardar';
        });
        li.appendChild(btnEditar);

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';
        btnEliminar.className = 'btn-eliminar';
        btnEliminar.style.marginLeft = '10px';
        btnEliminar.addEventListener('click', () => {
            nombres.splice(index, 1);
            guardarNombres();
            renderizarNombres();
            if (indiceEditando === index) {
                formulario.reset();
                indiceEditando = -1;
                formulario.querySelector('button[type="submit"]').textContent = 'Registrar';
            }
        });
        li.appendChild(btnEliminar);

        lista.appendChild(li);
    });
}

formulario.addEventListener('submit', e => {
    e.preventDefault();
    const nombre = inputNombre.value.trim();
    if (!nombre) return;

    if (indiceEditando === -1) {
        // Nuevo nombre
        if (nombres.includes(nombre)) {
            alert('Este nombre ya está registrado.');
            return;
        }
        nombres.push(nombre);
    } else {
        // Editar nombre existente
        if (nombres.includes(nombre) && nombres[indiceEditando] !== nombre) {
            alert('Este nombre ya está registrado.');
            return;
        }
        nombres[indiceEditando] = nombre;
        indiceEditando = -1;
        formulario.querySelector('button[type="submit"]').textContent = 'Registrar';
    }

    guardarNombres();
    renderizarNombres();
    formulario.reset();
});

renderizarNombres();