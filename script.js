const EMAIL_ADMIN = "joanacostacorrea@gmail.com";

import { auth, provider } from "./firebaseConfig.js";

import {
    signInWithPopup,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    salvarAluno,
    listarAlunos,
    excluirAluno,
    editarAluno
} from "./crud.js";

const btnLogin = document.getElementById("btn-login");
const btnSair = document.getElementById("btn-sair");
const areaAdmin = document.getElementById("area-admin");
const tipoUsuario = document.getElementById("tipo-usuario");
const formAluno = document.getElementById("form-aluno");
const listaAlunos = document.getElementById("lista-alunos");

const idAluno = document.getElementById("id-aluno");
const inputFoto = document.getElementById("foto");
const inputNome = document.getElementById("nome");
const inputTurma = document.getElementById("turma");

let usuarioAdmin = false;
let grafico = null;

btnLogin.addEventListener("click", async () => {
    try {
        await signInWithPopup(auth, provider);
    } catch (erro) {
        console.error("Erro ao fazer login:", erro);
        alert("Erro ao fazer login. Veja o console.");
    }
});

btnSair.addEventListener("click", async () => {
    try {
        await signOut(auth);
    } catch (erro) {
        console.error("Erro ao sair:", erro);
    }
});

onAuthStateChanged(auth, (user) => {
    if (user && user.email === EMAIL_ADMIN) {
        usuarioAdmin = true;

        areaAdmin.classList.remove("oculto");
        btnLogin.classList.add("oculto");
        btnSair.classList.remove("oculto");

    tipoUsuario.textContent = `Você está logado como administrador! Bem-vindo: ${user.displayName}`;
    } else if (user) {
        usuarioAdmin = false;

        areaAdmin.classList.add("oculto");
        btnLogin.classList.add("oculto");
        btnSair.classList.remove("oculto");

        tipoUsuario.textContent = `Logado como aluno: ${user.displayName}`;
    }

    else {
    usuarioAdmin = false;

    areaAdmin.classList.add("oculto");
    btnLogin.classList.remove("oculto");
    btnSair.classList.add("oculto");

    tipoUsuario.textContent = "Você está visualizando como aluno.";
}

    carregarAlunos();
});

formAluno.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        const nome = inputNome.value;
        const turma = inputTurma.value;
        const minutos = Number(document.getElementById("minutos").value);
        const segundos = Number(document.getElementById("segundos").value);

        const tempo = (minutos * 60) + segundos;
        const foto = inputFoto.value;

        if (idAluno.value) {
            await editarAluno(idAluno.value, nome, turma, tempo, foto);
        } else {
            await salvarAluno(nome, turma, tempo, foto);
        }

        formAluno.reset();
        idAluno.value = "";

        carregarAlunos();

    } catch (erro) {
        console.error("Erro ao salvar aluno:", erro);
        alert("Erro ao salvar aluno. Veja o console.");
    }
});

inputFoto.addEventListener("change", () => {
    console.log("Imagem escolhida:", inputFoto.value);
});


async function carregarAlunos() {
    const alunos = await listarAlunos();

    listaAlunos.innerHTML = "";

    alunos.forEach((aluno) => {
        const min = Math.floor(aluno.tempo / 60);
        const seg = aluno.tempo % 60;

        const tempoFormatado = `${min}:${seg.toString().padStart(2, "0")}`;
        const card = document.createElement("div");
        card.classList.add("card");

        const fotoAluno = aluno.foto || "img/aluno1.png";

        card.innerHTML = `
      <img src="${fotoAluno}" alt="Foto do aluno">

      <div>
        <h3>${aluno.nome}</h3>
        <p><strong>Turma:</strong> ${aluno.turma}</p>
        <p><strong>Tempo:</strong> ${tempoFormatado}</p>
        <p><strong>Tipo:</strong> ${aluno.tipo}</p>

        ${usuarioAdmin
                ? `
              <button 
                class="editar" 
                data-id="${aluno.id}" 
                data-nome="${aluno.nome}" 
                data-turma="${aluno.turma}" 
                data-tempo="${aluno.tempo}"
                data-foto="${aluno.foto || ""}"
              >
                Editar
              </button>

              <button 
                class="excluir" 
                data-id="${aluno.id}"
              >
                Excluir
              </button>
            `
                : ""
            }
      </div>
    `;

        listaAlunos.appendChild(card);
    });

    document.querySelectorAll(".excluir").forEach((botao) => {
        botao.addEventListener("click", async () => {
            const id = botao.dataset.id;

            await excluirAluno(id);
            carregarAlunos();
        });
    });

    document.querySelectorAll(".editar").forEach((botao) => {
        botao.addEventListener("click", () => {
            idAluno.value = botao.dataset.id;
            inputNome.value = botao.dataset.nome;
            inputTurma.value = botao.dataset.turma;

            const min = Math.floor(botao.dataset.tempo / 60);
            const seg = botao.dataset.tempo % 60;

            document.getElementById("minutos").value = min;
            document.getElementById("segundos").value = seg;

            inputFoto.value = botao.dataset.foto;

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    });

    criarGrafico(alunos);
}

function criarGrafico(alunos) {
    const nomes = alunos.map((aluno) => aluno.nome);
    const tempos = alunos.map((aluno) => (aluno.tempo / 60).toFixed(2));

    const ctx = document.getElementById("graficoAlunos");

    if (grafico) {
        grafico.destroy();
    }

    grafico = new Chart(ctx, {
        type: "bar",
        data: {
            labels: nomes,
            datasets: [
                {
                    label: "Tempo (minutos)",
                    data: tempos
                }
            ]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}