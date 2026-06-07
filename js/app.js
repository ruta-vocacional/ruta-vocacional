let todasLasCarreras = [];

async function cargarCarreras() {

    try {

        const respuesta = await fetch("../data/carreras.json");

        todasLasCarreras = await respuesta.json();

        mostrarCarreras(todasLasCarreras);

    } catch(error) {

        console.error(error);

    }

}

function mostrarCarreras(carreras) {

    const contenedor =
        document.getElementById("contenedorCarreras");

    let html = "";

    carreras.forEach(carrera => {

        html += `

        <div class="card">

            <div class="card-content">

                <h2>${carrera.nombre}</h2>

                <p>${carrera.descripcion}</p>

                <div class="bloque">
                    <h3>Habilidades</h3>

                    <div class="tags">
                        ${carrera.habilidades.map(h =>
                            `<span class="tag">${h}</span>`
                        ).join("")}
                    </div>
                </div>

                <div class="bloque">
                    <h3>Campo Laboral</h3>
                    <p>${carrera.campoLaboral.join(", ")}</p>
                </div>

                <div class="bloque">
                    <h3>Universidades</h3>
                    <p>${carrera.universidades.join(" • ")}</p>
                </div>

                <button
                class="btn"
                onclick="mostrarInfografia('${carrera.imagen}')">
                 Ver Infografía
                </button>

            </div>

        </div>

        `;

    });

    contenedor.innerHTML = html;
}

function activarBuscador() {

    const input =
        document.getElementById("buscarCarrera");

    input.addEventListener("input", () => {

        const texto =
            input.value.toLowerCase();

        const filtradas =
            todasLasCarreras.filter(carrera =>
                carrera.nombre
                .toLowerCase()
                .includes(texto)
            );

        mostrarCarreras(filtradas);

    });

}

cargarCarreras().then(() => {

    activarBuscador();

});

function mostrarInfografia(url){

    document.getElementById("imagenModal").src = url;

    document.getElementById("visorInfografia")
    .style.display = "flex";
}

function cerrarInfografia(){

    document.getElementById("visorInfografia")
    .style.display = "none";
}