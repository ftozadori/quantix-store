import type { Produto } from '../domain/produto.ts';
import type { FiltroProdutos, ProdutoRepository } from '../domain/produto-repository.ts';

export function criarProdutoRepositoryMemoria(dadosIniciais: Produto[] = []): ProdutoRepository {
    const produtos = [...dadosIniciais];

    return {
        async listar(filtro: FiltroProdutos) {
            if (!filtro.categoria) return [...produtos];
            return produtos.filter((p) => p.categoria === filtro.categoria);
        },

        async buscarPorId(id: number) {
            return produtos.find((p) => p.id === id);
        }
    };
}