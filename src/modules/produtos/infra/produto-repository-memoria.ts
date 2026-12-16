import type { DadosProduto, Produto } from '../domain/produto.ts';
import type { FiltroProdutos, ProdutoRepository } from '../domain/produto-repository.ts';

export function criarProdutoRepositoryMemoria(dadosIniciais: Produto[] = []): ProdutoRepository {
    const produtos = [...dadosIniciais];
    let proximoId = Math.max(0, ...produtos.map((p) => p.id)) + 1;

    return {
        async listar(filtro: FiltroProdutos) {
            if (!filtro.categoria) return [...produtos];
            return produtos.filter((p) => p.categoria === filtro.categoria);
        },

        async buscarPorId(id: number) {
            return produtos.find((p) => p.id === id);
        },

        async buscarPorSku(sku: string) {
            return produtos.find((p) => p.sku === sku);
        },

        async criar(dados: DadosProduto) {
            const agora =  new Date();
            const produto: Produto = {
                ...dados,
                id: proximoId++,
                ativo: true,
                criadoEm: agora,
                atualizadoEm: agora,
            };
            produtos.push(produto);
            return produto;
        },
    };
}