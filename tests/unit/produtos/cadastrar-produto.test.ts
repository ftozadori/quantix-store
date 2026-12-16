import { beforeEach, describe, expect, it } from 'vitest';
import { criarCadastrarProduto } from '../../../src/modules/produtos/application/cadastrar-produto.ts';
import { criarProdutoRepositoryMemoria } from '../../../src/modules/produtos/infra/produto-repository-memoria.ts';
import { SkuDuplicadoError } from '../../../src/modules/produtos/domain/erros.ts';
import { ErroValidacao } from '../../../src/shared/erros.ts';
import { novoProdutoValido, produtosTeste } from '../../fixtures/produtos.ts';

describe('Caso de uso: cadastrar produto', () => {
  let cadastrarProduto: ReturnType<typeof criarCadastrarProduto>;

  beforeEach(() => {
    cadastrarProduto = criarCadastrarProduto(criarProdutoRepositoryMemoria(produtosTeste));
  });

  it('cadastra o produto com id, ativo e datas gerados pelo sistema', async () => {
    const produto = await cadastrarProduto(novoProdutoValido);

    expect(produto).toMatchObject(novoProdutoValido);
    expect(produto.id).toBe(3);
    expect(produto.ativo).toBe(true);
    expect(produto.criadoEm).toBeInstanceOf(Date);
    expect(produto.atualizadoEm).toEqual(produto.criadoEm);
  });

  it('lança SkuDuplicadoError quando o sku já existe', async () => {
    const promessa = cadastrarProduto({ ...novoProdutoValido, sku: 'NB-TESTE-1' });

    await expect(promessa).rejects.toBeInstanceOf(SkuDuplicadoError);
  });

  it('considera duplicado o mesmo sku escrito em minúsculo', async () => {
    const promessa = cadastrarProduto({ ...novoProdutoValido, sku: 'nb-teste-1' });

    await expect(promessa).rejects.toBeInstanceOf(SkuDuplicadoError);
  });

  it('lança ErroValidacao quando os dados são inválidos', async () => {
    const promessa = cadastrarProduto({ ...novoProdutoValido, estoque: -5 });

    await expect(promessa).rejects.toBeInstanceOf(ErroValidacao);
  });
});