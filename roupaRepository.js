import { connection } from "./connection.js";


export async function listarRoupas() {
  const comando = `
    select *
      from roupas
  `;

  let [registros] = await connection.query(comando);
  return registros;
}


export async function inserirRoupa(novaRoupa) {
  const comando = `
    INSERT INTO roupas (nome, tipo, tamanho, cor, preco, estoque)
               values (?, ?, ?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [novaRoupa.nome, novaRoupa.tipo, novaRoupa.tamanho, novaRoupa.cor, novaRoupa.preco, novaRoupa.estoque]);
  return info.insertId;
}