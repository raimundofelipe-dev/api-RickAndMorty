const btnBusca = document.getElementById('btn')
const ddInput = document.getElementById('inpt')
const result = document.getElementById('result')
const image = document.getElementById('img')

const getPersons = (value) => {
    const result = fetch(`https://rickandmortyapi.com/api/character/${value}`)
    .then((res) => res.json())
    .then((data) => {
        console.log(data)
        return data;
    })
    return result;
}

btnBusca.addEventListener('click',async () => {
    const value = ddInput.value;
    if(!value || isNaN(value)){
        showError("Digite um número válido.");
        return;
    }
    const ddUser = await getPersons(ddInput.value)
    
result.innerHTML = `
<h1>Nome do Persagem:${ddUser.name}. Espécie:${ddUser.species}</h1>`

image.src = ddUser.image
});

const showError = (msg) => {
    result.innerHTML = `<h2 style="color:red">${msg}</h2>`
    image.src = "";
}









