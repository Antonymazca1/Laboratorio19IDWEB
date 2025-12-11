const API_BASE = "https://pokeapi.co/api/v2/pokemon/";

// Función general con async/await y manejo de errores
async function getPokemon(idOrName) {
  const url = API_BASE + String(idOrName).toLowerCase();
  const resp = await fetch(url);
  if (!resp.ok) {
    throw new Error("Pokémon no encontrado. Código HTTP: " + resp.status);
  }
  return resp.json();
}

function inicializarEventos() {
  // 3. Pide al usuario un ID de Pokémon y muestra en consola su name
  const btnNombrePorId = document.getElementById("btnNombrePorId");
  btnNombrePorId.addEventListener("click", async () => {
    const id = document.getElementById("inputIdNombre").value;
    if (!id) {
      alert("Ingresa un ID primero");
      return;
    }
    try {
      const data = await getPokemon(id);
      console.log("Ejercicio 3:");
      console.log("ID:", id, "Nombre:", data.name);
    } catch (err) {
      console.error("Error al obtener Pokémon:", err.message);
    }
  });

  // 4. Usa .then para obtener altura y peso de Pikachu
  const btnPikachuThen = document.getElementById("btnPikachuThen");
  btnPikachuThen.addEventListener("click", () => {
    const url = API_BASE + "pikachu";
    fetch(url)
      .then((resp) => {
        if (!resp.ok) {
          throw new Error("Error HTTP: " + resp.status);
        }
        return resp.json();
      })
      .then((data) => {
        console.log("Ejercicio 4 (.then) – Pikachu:");
        console.log("Altura:", data.height);
        console.log("Peso:", data.weight);
      })
      .catch((err) => {
        console.error("Error con Pikachu (.then):", err.message);
      });
  });

  // 5. Usa async/await para obtener altura y peso de Pikachu
  const btnPikachuAsync = document.getElementById("btnPikachuAsync");
  btnPikachuAsync.addEventListener("click", async () => {
    try {
      const data = await getPokemon("pikachu");
      console.log("Ejercicio 5 (async/await) – Pikachu:");
      console.log("Altura:", data.height);
      console.log("Peso:", data.weight);
    } catch (err) {
      console.error("Error con Pikachu (async/await):", err.message);
    }
  });

  // 6. Muestra en consola la URL de sprites.front_default de Charizard
  const btnCharizardSprite = document.getElementById("btnCharizardSprite");
  btnCharizardSprite.addEventListener("click", async () => {
    try {
      const data = await getPokemon("charizard");
      console.log("Ejercicio 6 – Charizard sprite.front_default:");
      console.log(data.sprites.front_default);
    } catch (err) {
      console.error("Error con Charizard:", err.message);
    }
  });

  // 7. Listar los primeros 20 Pokémon
  const btnListar20 = document.getElementById("btnListar20");
  btnListar20.addEventListener("click", async () => {
    const lista = document.getElementById("lista20");
    lista.innerHTML = "";
    try {
      const resp = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
      if (!resp.ok) {
        throw new Error("Error HTTP: " + resp.status);
      }
      const data = await resp.json();
      data.results.forEach((poke, index) => {
        const li = document.createElement("li");
        li.textContent = (index + 1) + ". " + poke.name;
        lista.appendChild(li);
      });
    } catch (err) {
      console.error("Error al listar 20 Pokémon:", err.message);
    }
  });

  // 8. Obtener un Pokémon aleatorio
  const btnRandom = document.getElementById("btnRandom");
  btnRandom.addEventListener("click", async () => {
    const cont = document.getElementById("pokemonRandom");
    cont.innerHTML = "";
    const randomId = Math.floor(Math.random() * 898) + 1; // [1, 898]
    try {
      const data = await getPokemon(randomId);
      const div = document.createElement("div");
      div.className = "pokemon-detalle";
      div.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <div>
          <p><strong>ID:</strong> ${data.id}</p>
          <p><strong>Nombre:</strong> ${data.name}</p>
          <p><strong>Peso:</strong> ${data.weight}</p>
          <p><strong>Altura:</strong> ${data.height}</p>
        </div>
      `;
      cont.appendChild(div);
    } catch (err) {
      cont.textContent = "Error: " + err.message;
    }
  });

  // 9. Buscador visual con HTML + JS (ID)
  const btnBuscarVisual = document.getElementById("btnBuscarVisual");
  btnBuscarVisual.addEventListener("click", async () => {
    const id = document.getElementById("inputBuscadorId").value;
    const cont = document.getElementById("resultadoBuscador");
    cont.innerHTML = "";
    if (!id) {
      alert("Ingresa un ID");
      return;
    }
    try {
      const data = await getPokemon(id);
      const habilidades = data.abilities
        .map((hab) => hab.ability.name)
        .join(", ");

      const div = document.createElement("div");
      div.className = "pokemon-detalle";
      div.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <div>
          <p><strong>ID:</strong> ${data.id}</p>
          <p><strong>Nombre:</strong> ${data.name}</p>
          <p><strong>Peso:</strong> ${data.weight}</p>
          <p><strong>Altura:</strong> ${data.height}</p>
          <p><strong>Habilidades:</strong> ${habilidades}</p>
        </div>
      `;
      cont.appendChild(div);
    } catch (err) {
      cont.textContent = "Error: " + err.message;
    }
  });

  // 10. Al cargar, obtener los Pokémon del 1 al 10
  async function cargarPokemones1a10() {
    const cont = document.getElementById("contenedor1a10");
    cont.innerHTML = "";
    try {
      for (let i = 1; i <= 10; i++) {
        const data = await getPokemon(i);
        const card = document.createElement("div");
        card.className = "tarjeta";
        card.innerHTML = `
          <img src="${data.sprites.front_default}" alt="${data.name}">
          <p><strong>${data.name}</strong></p>
          <p>ID: ${data.id}</p>
        `;
        cont.appendChild(card);
      }
    } catch (err) {
      cont.textContent = "Error al cargar Pokémon 1-10: " + err.message;
    }
  }

  // 11. Buscar por nombre o ID y mostrar tipos
  const btnBuscarTipo = document.getElementById("btnBuscarTipo");
  btnBuscarTipo.addEventListener("click", async () => {
    const valor = document.getElementById("inputNombreTipo").value.trim();
    const cont = document.getElementById("resultadoTipos");
    cont.innerHTML = "";
    if (!valor) {
      alert("Ingresa un nombre o ID");
      return;
    }
    try {
      const data = await getPokemon(valor);
      const tipos = data.types
        .map((t) => t.type.name)
        .join(", ");

      const div = document.createElement("div");
      div.className = "pokemon-detalle";
      div.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <div>
          <p><strong>Nombre:</strong> ${data.name}</p>
          <p><strong>ID:</strong> ${data.id}</p>
          <p><strong>Tipos:</strong> ${tipos}</p>
        </div>
      `;
      cont.appendChild(div);
    } catch (err) {
      cont.textContent = "Error: " + err.message;
    }
  });

  // 12. Mostrar estadísticas base de un Pokémon (por consola)
  const btnBuscarStats12 = document.getElementById("btnBuscarStats12");
  btnBuscarStats12.addEventListener("click", async () => {
    const valor = document.getElementById("inputStats12").value.trim();
    if (!valor) {
      alert("Ingresa un nombre o ID");
      return;
    }
    try {
      const data = await getPokemon(valor);
      console.log("Ejercicio 12 – Stats base de:", data.name);
      data.stats.forEach((s) => {
        console.log(`${s.stat.name}: ${s.base_stat}`);
      });
    } catch (err) {
      console.error("Error al obtener stats (ej.12):", err.message);
    }
  });

  // 13. Mostrar stats de un Pokémon en una tabla (HTML)
  const btnBuscarStats13 = document.getElementById("btnBuscarStats13");
  btnBuscarStats13.addEventListener("click", async () => {
    const valor = document.getElementById("inputStats13").value.trim();
    const cont = document.getElementById("resultadoStats13");
    cont.innerHTML = "";
    if (!valor) {
      alert("Ingresa un nombre o ID");
      return;
    }
    try {
      const data = await getPokemon(valor);

      const nombresStatsObjetivo = [
        "hp",
        "attack",
        "defense",
        "speed",
        "special-attack",
        "special-defense"
      ];

      const statsFiltrados = data.stats.filter((s) =>
        nombresStatsObjetivo.includes(s.stat.name)
      );

      const tabla = document.createElement("table");
      const thead = document.createElement("thead");
      thead.innerHTML = "<tr><th>Stat</th><th>Valor base</th></tr>";
      tabla.appendChild(thead);

      const tbody = document.createElement("tbody");
      statsFiltrados.forEach((s) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${s.stat.name}</td>
          <td>${s.base_stat}</td>
        `;
        tbody.appendChild(tr);
      });
      tabla.appendChild(tbody);

      const titulo = document.createElement("p");
      titulo.innerHTML = `<strong>${data.name}</strong> (ID: ${data.id})`;

      cont.appendChild(titulo);
      cont.appendChild(tabla);
    } catch (err) {
      cont.textContent = "Error al obtener stats (ej.13): " + err.message;
    }
  });

  // 14. App web que muestre información básica de los primeros 12 Pokémon
  let pokemones1a12 = [];
  let paginaActual = 0; // 0 => primeros 3

  async function cargarPokemones1a12() {
    pokemones1a12 = [];
    try {
      for (let i = 1; i <= 12; i++) {
        const data = await getPokemon(i);
        pokemones1a12.push(data);
      }
      renderizarPagina();
    } catch (err) {
      const cont = document.getElementById("contenedor1a12");
      cont.textContent = "Error al cargar Pokémon 1-12: " + err.message;
    }
  }

  function renderizarPagina() {
    const cont = document.getElementById("contenedor1a12");
    const spanPag = document.getElementById("spanPagina");
    cont.innerHTML = "";

    const porPagina = 3;
    const inicio = paginaActual * porPagina;
    const fin = inicio + porPagina;
    const grupo = pokemones1a12.slice(inicio, fin);

    grupo.forEach((data) => {
      const card = document.createElement("div");
      card.className = "tarjeta";
      card.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>${data.name}</strong></p>
        <p>ID: ${data.id}</p>
      `;
      cont.appendChild(card);
    });

    spanPag.textContent = (paginaActual + 1);
  }

  const btnAnterior = document.getElementById("btnAnterior");
  const btnSiguiente = document.getElementById("btnSiguiente");

  btnAnterior.addEventListener("click", () => {
    if (paginaActual > 0) {
      paginaActual--;
      renderizarPagina();
    }
  });

  btnSiguiente.addEventListener("click", () => {
    const totalPaginas = Math.ceil(pokemones1a12.length / 3);
    if (paginaActual < totalPaginas - 1) {
      paginaActual++;
      renderizarPagina();
    }
  });

  // Llamadas iniciales (ejercicio 10 y 14)
  cargarPokemones1a10();
  cargarPokemones1a12();
}

// Esperar a que cargue el DOM
window.addEventListener("DOMContentLoaded", inicializarEventos);
