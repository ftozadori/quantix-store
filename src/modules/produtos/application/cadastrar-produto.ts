import { SkuDuplicadoError } from "../domain/erros.ts";
import type { ProdutoRepository } from "../domain/produto-repository.ts";
import { dadosProdutoSchema, type Produto } from "../domain/produto.ts";
import { validar } from '../../../shared/validacao.ts';

export function criarCadastrarProduto(repository: ProdutoRepository){
    return async (entrada: unknown): Promise<Produto> => {
        const dados = validar(dadosProdutoSchema, entrada);

        const existente = await repository.buscarPorSku(dados.sku);
        if (existente) throw new SkuDuplicadoError(dados.sku);

        return repository.criar(dados);
    };
}