function abrirSorpresa() {
    // 1. Música (reproducir sin mostrar controles)
    const musica = document.getElementById('musicaNavidena');
    musica.volume = 0.6; // Volumen al 60%
    musica.play();

    // 2. Ocultar el regalo y el árbol
    document.getElementById('regalo').style.display = 'none';
    document.querySelector('.arbol').style.display = 'none';
    
    // 3. Ocultar la instrucción inicial "Abre el regalo"
    document.getElementById('estado-regalo').style.display = 'none';

    // 4. Mostrar la sorpresa (Mensaje, foto y subtítulo)
    document.getElementById('sorpresa').classList.remove('hidden');
    
    console.log("¡Navidad activada para Mami! 💜");
}