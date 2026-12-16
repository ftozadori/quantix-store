import type { Produto } from '../domain/produto.ts';
import type { ProdutoRepository } from '../domain/produto-repository.ts';
import { ProdutoNaoEncontradoError } from '../domain/erros.ts';

export function criarBuscarProduto(repository: ProdutoRepository) {
  return async (id: number): Promise<Produto> => {
    const produto = await repository.buscarPorId(id);
    if (!produto) throw new ProdutoNaoEncontradoError();
    return produto;
  };
}