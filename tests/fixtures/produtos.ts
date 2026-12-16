import type { Produto } from '../../src/modules/produtos/domain/produto.ts';

const dataCadastro = new Date('2026-12-01T12:00:00.000Z');

export const produtosTeste: Produto[] = [
  {
    id: 1,
    sku: 'NB-TESTE-1',
    nome: 'Notebook Teste',
    marca: 'Marca Teste',
    categoria: 'notebooks',
    precoCentavos: 300000,
    estoque: 5,
    ativo: true,
    criadoEm: dataCadastro,
    atualizadoEm: dataCadastro,
  },
  {
    id: 2,
    sku: 'MS-TESTE-1',
    nome: 'Mouse Teste',
    marca: 'Marca Teste',
    categoria: 'perifericos',
    precoCentavos: 10000,
    estoque: 50,
    ativo: true,
    criadoEm: dataCadastro,
    atualizadoEm: dataCadastro,
  },
];

export const novoProdutoValido = {
  sku: 'FN-SAMS-S25',
  nome: 'Smartphone Samsung Galaxy S25',
  descricao: '256 GB, 8 GB de RAM',
  marca: 'Samsung',
  categoria: 'smartphones',
  precoCentavos: 499900,
  estoque: 10,
};

export function paraJson(valor: unknown) {
  return JSON.parse(JSON.stringify(valor));
}