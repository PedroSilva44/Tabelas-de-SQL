import { connection } from "./connection.js";


export async function listarFilmes() {
  const comando = `
    select *
      from filmes
  `;

  let [registros] = await connection.query(comando);
  return registros;
}


export async function inserirFilme(novoFilme) {
  const comando = `
    INSERT INTO filmes (nm_filme,nm_diretor,fm_genero,dt_lancamento,bt_destaque)
               values (?, ?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [novoFilme.nm_filme, novoFilme.nm_diretor, novoFilme.fm_genero, novoFilme.dt_lancamento, novoFilme.bt_destaque]);
  return info.insertId;
}