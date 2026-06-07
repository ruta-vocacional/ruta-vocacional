let universidades = [];

async function cargarUniversidades() {

    const respuesta =
        await fetch("../data/universidades.json");

    universidades =
        await respuesta.json();

    mostrarUniversidades(universidades);

}

function mostrarUniversidades(lista) {

    const contenedor =
        document.getElementById(
            "contenedorUniversidades"
        );

    let html = "";

    lista.forEach(u => {

        html += `

<a href="universidad.html?id=${u.siglas.toLowerCase()}" class="card-link">

<div class="card">

<h2>${u.siglas}</h2>

<h3>${u.nombre}</h3>

<p>📍 ${u.ciudad}</p>

<p>🏛️ ${u.tipo}</p>

<div class="tags">

${u.carreras.map(c =>
`<span class="tag">${c}</span>`
).join("")}

</div>

</div>

</a>

`;

    });

    contenedor.innerHTML = html;

}

function activarBuscador() {

    const input =
        document.getElementById(
            "buscarUniversidad"
        );

    input.addEventListener("input", () => {

        const texto =
            input.value.toLowerCase();

        const resultado =
            universidades.filter(u =>

                u.nombre.toLowerCase().includes(texto)
                ||
                u.siglas.toLowerCase().includes(texto)

            );

        mostrarUniversidades(resultado);

    });

}

cargarUniversidades().then(() => {

    activarBuscador();

});
