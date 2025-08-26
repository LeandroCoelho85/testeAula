function trocarModo() {
    document.body.classList.toggle('escuro');

}

function chamar() {
    fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {

            console.log(data);
            data.forEach(produto => {
                let p = document.createElement('p');
                p.innerHTML = `${produto.title} - ${produto.description} - ${produto.price}`;
                document.body.appendChild(p);

            })
        });
}



function verificaCor() {
    let cor = document.getElementById("cor").value;
    cor = cor.toLowerCase();

    switch (cor) {
        case "azul":
            document.body.style.backgroundColor = "blue";
            break;

        case "vermelho":
            document.body.style.backgroundColor = "red";
            break;

        case "amarelo":
            document.body.style.backgroundColor = "yellow";
            break;

        case "verde":
            document.body.style.backgroundColor = "green";
            break;

        case "rosa":
            document.body.style.backgroundColor = "pink";
            break;

        case "cinza":
            document.body.style.backgroundColor = "gray";
            break;

        default:
            document.getElementById("teste").innerHTML = "Essa cor não está disponivel " + cor;

    }
}

function diaDaSemana() {
    var dia = new Date().getDay();

    switch (dia) {
        case 0:
            document.getElementById("data").innerHTML = "Hoje é Domingo";
            break;

        case 1:
            document.getElementById("data").innerHTML = "Hoje é Segunda-Feira";
            break;

        case 2:
            document.getElementById("data").innerHTML = "Hoje é Terça-Feira";
            break;

        case 3:
            document.getElementById("data").innerHTML = "Hoje é Quarta-Feira";
            break;

        case 4:
            document.getElementById("data").innerHTML = "Hoje é Quinta-Feira";
            break;

        case 5:
            document.getElementById("data").innerHTML = "Hoje é Sexta-Feira";
            break;

        case 6:
            document.getElementById("data").innerHTML = "Hoje é Sábado";
            break;

        default:
            document.getElementById("data").innerHTML = "Não sei que dia é...";

    }
}

for (let i = 1920; i < 2021; i++) {
    document.getElementById("ano").innerHTML += "<option value='" + i + "'>" + i + "</option>";
}

for (let m = 1; m < 13; m++) {
    document.getElementById("mes").innerHTML += "<option value='" + m + "'>" + m + "</option>";
}
//comando base para pegar a data atual.
let data = new Date();

const mesesDoAno = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio",
    "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"]
let mesEscrito = mesesDoAno[data.getMonth()];
console.log(mesEscrito);
