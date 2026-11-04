 
const botonAgregar = document.querySelector('#btn-agregar'); 

const contadorCarrito = document.querySelector('#contador-carrito');

let cantidadArticulos = parseInt(localStorage.getItem('cantidadArticulos')) || 0;


contadorCarrito.textContent = cantidadArticulos;

botonAgregar.addEventListener('click', () => {
    
    cantidadArticulos++;

    
    contadorCarrito.textContent = cantidadArticulos;


    localStorage.setItem('cantidadArticulos', cantidadArticulos);
});



console.log("El script se cargó correctamente y el contador actual es:", cantidadArticulos);