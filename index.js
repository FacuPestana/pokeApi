// Selección de elementos del DOM
let titulo = document.querySelector('#titulo');    
let imagen = document.querySelector('#imagen');    
let boton = document.querySelector('#boton');      
let barra = document.getElementById("barra-progreso");
let caja = document.querySelector('.caja');

// Contenedor extra para mostrar tipo y habilidades
let info = document.createElement("div");
info.id = "info";
caja.appendChild(info);

//------------------------------------------------------------------------------------------------------------------
// ----------------------
// Reloj en tiempo real
// ----------------------

// Crear contenedor del reloj
let reloj = document.createElement("div");
reloj.id = "reloj";
reloj.style.textAlign = "center";
reloj.style.fontSize = "1.5rem";
reloj.style.fontWeight = "bold";
reloj.style.marginBottom = "10px";

// Insertar el reloj antes de la tarjeta
document.body.insertBefore(reloj, document.querySelector(".caja"));

// Función para actualizar la hora de Argentina
function actualizarHora() {
    let ahora = new Date();
    // Hora de Argentina (GMT-3)
    let horaArg = ahora.toLocaleTimeString("es-AR", { hour12: false, timeZone: "America/Argentina/Buenos_Aires" });
    reloj.textContent = horaArg;
}

// Actualizar la hora cada segundo
setInterval(actualizarHora, 1000);
actualizarHora(); // Para que aparezca al instante


//-----------------------------------------------------------------------------------------------------------------

// Lista de Pokémon válidos
let pokemones = ["bulbasaur", "charmander", "squirtle", "pikachu", "eevee", "snorlax", "mewtwo", "jigglypuff"];
let index = 0;

// Función para capitalizar la primera letra
function capitalizar(palabra) {
    return palabra.charAt(0).toUpperCase() + palabra.slice(1);
}

// Función para actualizar la barra de progreso
function actualizarBarra() {
    let porcentaje = ((index) / pokemones.length) * 100; // index empieza en 0
    barra.style.width = porcentaje + "%";
}

// Función para cargar un Pokémon
function cargarPokemon(nombre) {
    // Fetch principal para datos del Pokémon
    fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}/`)
        .then(respuesta => {
            if (!respuesta.ok) throw new Error("Pokémon no encontrado");
            return respuesta.json();
        })
        .then(datos => {
            // Fetch adicional para nombre en español
            fetch(`https://pokeapi.co/api/v2/pokemon-species/${nombre}/`)
                .then(res => res.json())
                .then(especie => {
                    let nombreEsp = especie.names.find(n => n.language.name === "es")?.name || capitalizar(datos.name);
                    titulo.textContent = nombreEsp;
                });

            // Imagen
            imagen.src = datos.sprites.front_default || "https://via.placeholder.com/150";

            // Tipo y habilidades
            let tipos = datos.types.map(t => capitalizar(t.type.name)).join(", ");
            let habilidades = datos.abilities
                .slice(0, 3)
                .map(h => capitalizar(h.ability.name))
                .join(", ");

            // Mostrar info
            info.innerHTML = `
                <p><b>Tipo:</b> ${tipos}</p>
                <p><b>Habilidades:</b> ${habilidades}</p>
            `;

            // Actualizar barra
            actualizarBarra();
        })
        .catch(err => {
            console.error(err);
            titulo.textContent = "Error al cargar Pokémon";
            imagen.src = "https://via.placeholder.com/150";
            info.innerHTML = "";
        });
}

/// La lógica del botón, corregida
boton.onclick = function () {
    // Carga el Pokémon en el índice actual
    cargarPokemon(pokemones[index]);
    // Incrementar el índice para la siguiente vez
    index++;
    // Si el índice llega al final, vuelve al inicio
    if (index >= pokemones.length) {
        index = 0;
    }
};

// Al inicio, mostramos solo la Pokébola y dejamos info vacía
titulo.textContent = "Nombre Pokémon";
imagen.src = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Pokebola-pokeball-png-0.png/960px-Pokebola-pokeball-png-0.png";
info.innerHTML = "";
barra.style.width = "0%"; // Comienza con 0%