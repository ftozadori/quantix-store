import type { FiltroProdutos, ProdutoRepository } from '../domain/produto-repository.ts';

export function criarListarProdutos(repository: ProdutoRepository) {
    return (filtro: FiltroProdutos) => repository.listar(filtro);
}