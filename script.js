// Buscar un pokemon por el nombre
document.getElementById("searchBtn").addEventListener("click", async () => {
  const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
  const card = document.getElementById("characterCard");

  if (!pokemonName) return alert("Ingresa el nombre del Pokemón");

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!res.ok) throw new Error("Pokemón no encontrado");

    const data = await res.json();
    console.log(data);

    card.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>Peso:</strong> ${data.weight} Kilos</p>
    `;

    card.style.display = "block";
  } catch (error) {
    card.innerHTML = `<p>${error.message}</p>`;
    card.style.display = "block";
  }
});

// Petición para mostrar los primeros 50 pokemones
const URL = "https://pokeapi.co/api/v2/pokemon?limit=50";

async function obtenerPokemon() {
  try {
    const respuesta = await fetch(URL);
    const datos = await respuesta.json();
    
    // Recorrer la lista y buscar los detalles de cada uno
    for (const pokemon of datos.results) {
      const detalleRespuesta = await fetch(pokemon.url);
      const detalles = await detalleRespuesta.json();
      
      console.log(`${detalles.id}: ${detalles.name}`);
      // Aquí puedes renderizar en HTML: detalles.sprites.front_default
    }
  } catch (error) {
    console.error("Error al obtener Pokémon:", error);
  }
}

obtenerPokemon();

//Petición para mostrar detalles de un pokemon por el nombre
async function obtenerDetallesPokemon(nombre) {
    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);
        const data = await respuesta.json();

        // 1. Detalles Generales
        console.log(`Nombre: ${data.name}`);
        console.log(`ID: ${data.id}`);
        console.log(`Altura: ${data.height}`);
        console.log(`Peso: ${data.weight}`);

        // 2. Obtener Habilidades
        console.log("Habilidades:");
        data.abilities.forEach(habilidad => {
            console.log(`- ${habilidad.ability.name}`);
        });

        // 3. Obtener Imagen (Sprite)
        console.log(`Imagen: ${data.sprites.front_default}`);

    } catch (error) {
        console.error("Error al obtener el Pokémon:", error);
    }
}
// Llamar a la función
obtenerDetallesPokemon("paras");

// Petición para mostrar pokemones por el tipo
async function obtenerPokemonPorTipo(tipo) {
  try {
    // 1. Hacer la petición al endpoint de tipos
    const respuesta = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
    
    if (!respuesta.ok) {
      throw new Error('No se pudo obtener el tipo de Pokémon');
    }

    // 2. Convertir la respuesta a JSON
    const datos = await respuesta.json();
    
    // 3. Acceder a la lista de Pokémon de ese tipo
    const pokemonLista = datos.pokemon;
    console.log(`Pokémon de tipo ${tipo}:`);
    
    // 4. Mostrar los primeros 5 nombres
    pokemonLista.slice(0, 5).forEach(p => console.log(p.pokemon.name));
    
  } catch (error) {
    console.error('Error:', error);
  }
}

// Llamar a la función
obtenerPokemonPorTipo('fire');