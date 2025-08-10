import { connection } from "./connection.js";


export async function listarCarros() {
  const comando = `
    select *
      from carros
  `;

  let [registros] = await connection.query(comando);
  return registros;
}


export async function inserirCarro(novoCarro) {
  const comando = `
    INSERT INTO carros (Valor, Placa, modelo, ano_fabricacao, cor, ar_condicionado)
               values (?, ?, ?, ?, ?, ?)
  `

  let [info] = await connection.query(comando, [novoCarro.Valor, novoCarro.Placa, novoCarro.modelo, novoCarro.ano_fabricacao, novoCarro.cor, novoCarro.ar_condicionado])
  return info.insertId;
}