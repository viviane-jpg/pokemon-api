async function buscarPokemon() {
    //pegar os elementos de input(campo) e resultado (onde vai aparecer o pokémon)
    const nome = document.getElementById('pokemonInput').value.toLowerCase()
    const resultDiv = document.getElementById('result')

    //caso o usuário não digite um nome
    if (!nome) {
        resultDiv.innerHTML = "<p class='error'>Digite um nome!</p>"
        return;
    }
    try {
        //faz uma requisição para API usando fetch()
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
        
        if (!response.ok) {
            throw new Error("Pokémon não encontrado!");
        } 

        // converter a resposta da api para JSON
        const data = await response.json();

        //acessa a imagem oficial do pokemon na API
        const imagem = data.sprites.other['official-artwork'].front_default
        //pega os tipos (ex: elétric, fogo, etc)
        const tipos = data.types.map(t => t.type.name).join(", ")

        //monta o HTML com os dados do pokémon para exibir na página
        resultDiv.innerHTML = `
            <div class="card tipo-${data.name}">
                <img src="${imagem}" alt="${data.name}">
                <h3>${data.name.toUpperCase()}</h3>
                <p><strong>Tipo:</strong> ${tipos}</p>
            </div>
        `;

    } catch (error) {
        resultDiv.innerHTML = `<p class='error'>${error.message}</p>`;
    }
}
