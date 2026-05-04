import { database } from "./firebaseConfig.js";

import {
  ref,
  push,
  set,
  get,
  remove,
  update
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const alunosRef = ref(database, "alunos");

export async function salvarAluno(nome, turma, tempo, foto) {
  const novoAlunoRef = push(alunosRef);

  await set(novoAlunoRef, {
    nome: nome,
    turma: turma,
    tempo: Number(tempo),
    foto: foto,
    tipo: "aluno"
  });
}

export async function listarAlunos() {
  const snapshot = await get(alunosRef);

  let alunos = [];

  if (snapshot.exists()) {
    const dados = snapshot.val();

    Object.keys(dados).forEach((id) => {
      alunos.push({
        id: id,
        ...dados[id]
      });
    });
  }

  return alunos;
}

export async function excluirAluno(id) {
  await remove(ref(database, `alunos/${id}`));
}

export async function editarAluno(id, nome, turma, tempo, foto) {
  await update(ref(database, `alunos/${id}`), {
    nome: nome,
    turma: turma,
    tempo: Number(tempo),
    foto: foto
  });
}