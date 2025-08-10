import * as repo from "./cursoRepository.js"
import * as repo2 from "./alunoRepository.js"
import * as repo3 from "./motoRepository.js"
import * as repo4 from "./pizzaRepository.js"
import * as repo5 from "./animeRepository.js"
import * as repo6 from "./livroRepository.js"
import * as repo7 from "./carroRepository.js"
import * as repo8 from "./filmeRepository.js"
import * as repo9 from "./crushRepository.js"
import * as repo10 from "./roupaRepository.js"

import express from 'express'
const api = express();
api.use(express.json());


api.get('/calculadora/somar/:n1/:n2', (req, resp) => {
  let num1 = Number(req.params.n1);
  let num2 = Number(req.params.n2);

  let soma = num1 + num2;

  resp.send({
    resultado: soma
  });
})

api.get('/calculadora/subtrair', (req, resp) => {
  let n1 = Number(req.query.n1);
  let n2 = Number(req.query.n2);

  let sub = n1 - n2;

  resp.send({
    resultado: sub
  })
})

api.post('/calculadora/multiplicar', (req, resp) => {
  let valores = req.body;
  
  let multp = valores.n1 * valores.n2;

  resp.send({
    resultado: multp
  })

})


/*      CONEXÃO COM MYSQL TABELAS      */


/*      TABELA DE CURSOS      */

api.get('/curso', async (req, resp) => {
  let registros = await repo.listarCursos();
  resp.send(registros);
})

api.post('/curso', async (req, resp) => {
  let novoCurso = req.body;
  
  let id = await repo.inserirCurso(novoCurso);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE ALUNOS      */

api.get('/aluno', async (req, resp) => {
  let registros = await repo2.listarAlunos();
  resp.send(registros);
})

api.post('/aluno', async (req, resp) => {
  let novoAluno = req.body;
  
  let id = await repo2.inserirAluno(novoAluno);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE MOTOS      */

api.get('/moto', async (req, resp) => {
  let registros = await repo3.listarMotos();
  resp.send(registros);
})

api.post('/moto', async (req, resp) => {
  let novaMoto = req.body;
  
  let id = await repo3.inserirMoto(novaMoto);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE PIZZAS      */

api.get('/pizza', async (req, resp) => {
  let registros = await repo4.listarPizzas();
  resp.send(registros);
})

api.post('/pizza', async (req, resp) => {
  let novaPizza = req.body;
  
  let id = await repo4.inserirPizza(novaPizza);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE ANIMES      */

api.get('/anime', async (req, resp) => {
  let registros = await repo5.listarAnimes();
  resp.send(registros);
})

api.post('/anime', async (req, resp) => {
  let novoAnime = req.body;
  
  let id = await repo5.inserirAnime(novoAnime);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE LIVROS      */

api.get('/livro', async (req, resp) => {
  let registros = await repo6.listarLivros();
  resp.send(registros);
})

api.post('/livro', async (req, resp) => {
  let novoLivro = req.body;
  
  let id = await repo6.inserirLivro(novoLivro);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE CARROS      */

api.get('/carro', async (req, resp) => {
  let registros = await repo7.listarCarros();
  resp.send(registros);
})

api.post('/carro', async (req, resp) => {
  let novoCarro = req.body;
  
  let id = await repo7.inserirCarro(novoCarro);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE FILMES      */

api.get('/filme', async (req, resp) => {
  let registros = await repo8.listarFilmes();
  resp.send(registros);
})

api.post('/filme', async (req, resp) => {
  let novoFilme = req.body;
  
  let id = await repo8.inserirFilme(novoFilme);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE CRUSHES      */

api.get('/crush', async (req, resp) => {
  let registros = await repo9.listarCrushes();
  resp.send(registros);
})

api.post('/crush', async (req, resp) => {
  let novoCrush = req.body;
  
  let id = await repo9.inserirCrush(novoCrush);

  resp.send({
    novoId: id
  })
})

/*      TABELA DE ROUPAS      */

api.get('/roupa', async (req, resp) => {
  let registros = await repo10.listarRoupas();
  resp.send(registros);
})

api.post('/roupa', async (req, resp) => {
  let novaRoupa = req.body;
  
  let id = await repo10.inserirRoupa(novaRoupa);

  resp.send({
    novoId: id
  })
})

api.listen(5010, () => console.log('..: API subiu com sucesso!'));