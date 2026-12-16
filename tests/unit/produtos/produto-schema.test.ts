import { describe, expect, it } from 'vitest';
import { dadosProdutoSchema } from '../../../src/modules/produtos/domain/produto.ts';
import { novoProdutoValido } from '../../fixtures/produtos.ts';

function camposComErro(entrada: unknown): string[] {
  const resultado = dadosProdutoSchema.safeParse(entrada);
  if (resultado.success) return [];
  return resultado.error.issues.map((issue) => issue.path.map(String).join('.'));
}

describe('Schema de produto', () => {
  it('aceita um produto válido', () => {
    expect(camposComErro(novoProdutoValido)).toEqual([]);
  });

  it('remove espaços das pontas e deixa o sku em maiúsculo', () => {
    const resultado = dadosProdutoSchema.parse({
      ...novoProdutoValido,
      sku: '  fn-sams-s25 ',
      nome: '  Smartphone Samsung  ',
    });

    expect(resultado.sku).toBe('FN-SAMS-S25');
    expect(resultado.nome).toBe('Smartphone Samsung');
  });

  it('aceita produto sem descrição', () => {
    const { descricao: _descricao, ...semDescricao } = novoProdutoValido;
    expect(camposComErro(semDescricao)).toEqual([]);
  });

  it('rejeita nome com menos de 3 caracteres', () => {
    expect(camposComErro({ ...novoProdutoValido, nome: 'TV' })).toEqual(['nome']);
  });

  it('rejeita sku com caracteres inválidos', () => {
    expect(camposComErro({ ...novoProdutoValido, sku: 'FN_SAMS S25' })).toEqual(['sku']);
  });

  it('rejeita categoria que não está na lista', () => {
    expect(camposComErro({ ...novoProdutoValido, categoria: 'geladeiras' })).toEqual(['categoria']);
  });

  it('rejeita preço zero ou negativo', () => {
    expect(camposComErro({ ...novoProdutoValido, precoCentavos: 0 })).toEqual(['precoCentavos']);
    expect(camposComErro({ ...novoProdutoValido, precoCentavos: -100 })).toEqual(['precoCentavos']);
  });

  it('rejeita preço com casas decimais', () => {
    expect(camposComErro({ ...novoProdutoValido, precoCentavos: 199.9 })).toEqual(['precoCentavos']);
  });

  it('rejeita preço enviado como texto', () => {
    expect(camposComErro({ ...novoProdutoValido, precoCentavos: '19990' })).toEqual(['precoCentavos']);
  });

  it('aceita estoque zero e rejeita estoque negativo', () => {
    expect(camposComErro({ ...novoProdutoValido, estoque: 0 })).toEqual([]);
    expect(camposComErro({ ...novoProdutoValido, estoque: -1 })).toEqual(['estoque']);
  });

  it('aponta todos os campos obrigatórios que estão faltando', () => {
    expect(camposComErro({})).toEqual(['sku', 'nome', 'marca', 'categoria', 'precoCentavos', 'estoque']);
  });
});