import { Router } from 'express';
import type { ProdutoRepository } from '../domain/produto-repository.ts';
import { criarListarProdutos } from '../application/listar-produtos.ts';
import { criarBuscarProduto } from '../application/buscar-produto.ts';
import { criarCadastrarProduto } from '../application/cadastrar-produto.ts';
import { ErroValidacao } from '../../../shared/erros.ts';

function lerId(valor: string): number {
  const id = Number(valor);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ErroValidacao([{ campo: 'id', mensagem: 'id deve ser um número inteiro positivo' }]);
  }
  return id;
}

export function criarProdutosRoutes(repository: ProdutoRepository): Router {
  const router = Router();
  const listarProdutos = criarListarProdutos(repository);
  const buscarProduto = criarBuscarProduto(repository);
  const cadastrarProduto = criarCadastrarProduto(repository);

  router.get('/', async (req, res) => {
    const categoria = typeof req.query.categoria === 'string' ? req.query.categoria : undefined;
    const produtos = await listarProdutos({ categoria });
    res.json(produtos);
  });

  router.get('/:id', async (req, res) => {
    const produto = await buscarProduto(lerId(req.params.id));
    res.json(produto);
  });

  router.post('/', async (req, res) => {
    const produto = await cadastrarProduto(req.body);
    res.status(201).location(`/produtos/${produto.id}`).json(produto);
  });

  return router;
}