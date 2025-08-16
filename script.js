function mostrarPersonaje(nombre) {
    const contenedor = document.getElementById("contenedor-personaje");
    let imagen = "";
    let texto = "";

    if (nombre === "deadpool") {
        imagen = "deadpool.jpg"; // tu imagen
        texto = "Deadpool te desea un cumpleaños lleno de charadas.";
    } else if (nombre === "spiderman") {
        imagen = "spiderman.jpg"; // tu imagen
        texto = "Spiderman te manda saludos colgándose desde los edificios de la Carolina.";
    } else if (nombre === "onepiece") {
        imagen = "onepiece.jpg"; // tu imagen
        texto = "La tripulación de One Piece te desea mil aventuras.";
    }

    contenedor.innerHTML = `
        <img src="${imagen}" alt="${nombre}" class="personaje">
        <p class="texto-personaje">${texto}</p>
    `;
}

function lanzarConfeti() {
    // confeti simple
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    // esperar un poquito y luego ir a index.html
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000); // 2 segundos para que disfrute el confeti
}