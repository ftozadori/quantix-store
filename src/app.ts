import express from 'express';
import type { ProdutoRepository } from './modules/produtos/domain/produto-repository.ts';
import { criarProdutosRoutes } from './modules/produtos/http/produtos-routes.ts';
import { tratarErros } from './shared/http/tratar-erros.ts';

type Dependencias = {
    produtoRepository: ProdutoRepository;
};

export function criarApp({ produtoRepository }: Dependencias) {
    const app = express();

    app.use(express.json());
    app.use('/produtos', criarProdutosRoutes(produtoRepository));

    app.use((_req, res) => {
        res.status(404).json({ erro: 'Rota não encontrada' });
    });

    app.use(tratarErros);

    return app;
}