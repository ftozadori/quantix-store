import type { ProdutoRepository } from '../domain/produto-repository.ts';

export function criarBuscarProduto(repository: ProdutoRepository) {
    return (id: number) => repository.buscarPorId(id);
}