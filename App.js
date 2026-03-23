const cont = document.getElementById("pokedex");

async function cargarPokemon(id){
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();

    const tipos = data.types.map(t => t.type.name).join(", ");

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <h3>${data.name.toUpperCase()}</h3>
        <img src="${data.sprites.front_default}">
        <p><b>Tipo:</b> ${tipos}</p>
    `;

    cont.appendChild(card);
}

// cargar varios pokemon
for(let i=1; i<=20; i++){
    cargarPokemon(i);
}