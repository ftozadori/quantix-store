import { Router } from 'express';
import type { ProdutoRepository } from '../domain/produto-repository.ts';
import { criarListarProdutos } from '../application/listar-produtos.ts';
import { criarBuscarProduto } from '../application/buscar-produto.ts';

export function criarProdutosRoutes(repository: ProdutoRepository): Router {
    const router = Router();
    const listarProdutos = criarListarProdutos(repository);
    const buscarProduto = criarBuscarProduto(repository);

    router.get('/', async (req, res) => {
        const categoria = typeof req.query.categoria === 'string' ? req.query.categoria : undefined;
        const produtos = await listarProdutos({ categoria });
        res.json(produtos);
    });

    router.get('/:id', async (req, res ) => {
        const id = Number(req.params.id);
        if (!Number.isInteger(id)) {
            res.status(400).json({ erro: 'Id inválido' });
            return;
        }

        const produto = await buscarProduto(id);
        if (!produto) {
            res.status(404).json({ erro: 'Produto não encontrado' });
            return;
        }

        res.json(produto)
    });

    return router;
}