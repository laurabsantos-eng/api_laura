const btnpesquisarCli = document.getElementById('btnpesquisar');
const btnlimparCli = document.getElementById('btnlimpar');

btnpesquisarCli.addEventListener("click", event =>{
    event.preventDefault(); //impede que o navegador recarregue a pagina ao clicar no botão;
    const  inputCli = document.getElementById("cliInput");
    const valorCli = inputCli.value.trim(); //le o texto e remove os espaços

    if (valorCli === ""){
        alert("Por favor, insira uma cidade.");
    }

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(valorCli)}&count=1&language=pt`;

    fetch(url) //dispara uma requisição ao servidor pedindo dados 
    .then(response => response.json()) //converte a resposta em objeto JS
    .then(data => {
            if(data.results){
                alert("A cidade digitada é invalida!");
                console.error("a cidade digitada esta invalida");
            }
            atribuirCampos(data)

            const { latitude, longitude } = data.results[0];
            const urlPrevisao = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=3`;
    
            return fetch(urlPrevisao);
        })

        .then(response => response.json())
        .then(previsao => {
            atribuirCampos(previsao)
        })
        .catch(erro => {
            console.error("Erro ao Buscar a previsão");
            alert("Erro ao buscar a previsão")
        })
});

function atribuirCampos(data){
    document.querySelector("#hora").value = data.current_weather.time;
    document.querySelector("#temp").value = data.current_weather.temperature;
    document.querySelector("#vent").value = data.current_weather.windspeed;
    document.querySelector("#dvent").value = data.current_weather.winddirection;
}

btnlimparCli.addEventListener(`click`, (event) => {
    event.preventDefault();
    document.querySelector("#cliInput").value = "";
    document.querySelector("#temp").value = "";
    document.querySelector("#hora").value = "";
    document.querySelector("#vent").value = "";
    document.querySelector("#dvent").value = "";
});