// JavaScript básico para la página de Cristian

// Esperar a que la página cargue
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener el botón
    var boton = document.getElementById('boton');
    
    // Función para cuando se hace clic en el botón
    function hacerClic() {
        alert('¡Hola! Soy Cristian Virula');
        
        // Cambiar el texto del botón
        boton.textContent = '¡Gracias por hacer clic!';
        
        // Restaurar después de 2 segundos
        setTimeout(function() {
            boton.textContent = 'Haz clic aquí';
        }, 2000);
    }
    
    // Agregar evento al botón
    boton.addEventListener('click', hacerClic);
    
    // Mensaje en consola
    console.log('Página de Cristian Virula lista');
}); 