class Carro {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    buzinar() {
        alert(`O ${this.modelo} está buzinando: Biiiii bi!`);
    }

    calcularPrecoEstimado() {
        const idadeDoCarro = new Date().getFullYear() - this.ano;
        const precoBase = 118000;
        const desconto = idadeDoCarro * 6500;
        const precoFinal = Math.max(32000, precoBase - desconto);
        return precoFinal.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    }
}

const carrosFabricados = [];

function iniciarSistema() {
    atualizarPreview();
    atualizarContadores();
}

function atualizarPreview() {
    const marca = document.getElementById("marca").value.trim();
    const preview = document.getElementById("previewMarca");
    preview.textContent = marca === "" ? "Aguardando digitação..." : marca;
}

function destacarCampo(campo) {
    campo.classList.add("campo-destacado");

    setTimeout(() => {
        campo.classList.remove("campo-destacado");
    }, 600);
}

function limparFormulario() {
    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("ano").value = "";
    atualizarPreview();
}

function atualizarContadores() {
    const total = carrosFabricados.length;
    document.getElementById("contadorPatio").textContent = `${total} ${total === 1 ? "anúncio ativo" : "anúncios ativos"}`;
    document.getElementById("totalCarrosHero").textContent = `${total} ${total === 1 ? "veículo" : "veículos"}`;
}

function fabricarCarro() {
    const marca = document.getElementById("marca").value.trim();
    const modelo = document.getElementById("modelo").value.trim();
    const ano = Number(document.getElementById("ano").value);

    if (marca === "" || modelo === "" || ano <= 0) {
        alert("Preencha marca, modelo e ano corretamente antes de publicar o carro no pátio.");
        return;
    }

    const novoCarro = new Carro(marca, modelo, ano);
    carrosFabricados.push(novoCarro);
    adicionarCarroAoPatio(novoCarro);
    atualizarContadores();
    limparFormulario();
}

function adicionarCarroAoPatio(carro) {
    const patio = document.getElementById("patio");
    const card = document.createElement("article");

    card.className = "carro-card";
    card.innerHTML = `
        <div class="carro-topo">
            <span>Oferta online</span>
            <h3>${carro.modelo}</h3>
        </div>
        <div class="carro-info">
            <p><strong>Marca:</strong> ${carro.marca}</p>
            <p><strong>Ano:</strong> ${carro.ano}</p>
            <span class="preco-fake">${carro.calcularPrecoEstimado()}</span>
            <div class="chamada-card">
                <span>Publicado agora</span>
                <em>Clique para buzinar</em>
            </div>
        </div>
    `;

    card.onclick = function () {
        carro.buzinar();
    };

    card.onmouseover = function () {
        card.classList.add("inspecao-luzes");
    };

    card.onmouseout = function () {
        card.classList.remove("inspecao-luzes");
    };

    patio.prepend(card);
}
