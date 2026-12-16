import type { Produto } from '../domain/produto.ts';

const dataCadastro = new Date('2026-12-01T12:00:00.000Z');

export const produtosMock: Produto[] = [
  {
    id: 1,
    sku: 'NB-DELL-INS15',
    nome: 'Notebook Dell Inspiron 15',
    descricao: 'Intel Core i5, 16 GB de RAM, SSD de 512 GB, tela de 15,6"',
    marca: 'Dell',
    categoria: 'notebooks',
    precoCentavos: 389990,
    estoque: 12,
    ativo: true,
    criadoEm: dataCadastro,
    atualizadoEm: dataCadastro,
  },
  {
    id: 2,
    sku: 'MS-LOGI-G203',
    nome: 'Mouse Logitech G203',
    marca: 'Logitech',
    categoria: 'perifericos',
    precoCentavos: 12990,
    estoque: 80,
    ativo: true,
    criadoEm: dataCadastro,
    atualizadoEm: dataCadastro,
  },
  {
    id: 3,
    sku: 'MN-LG-24IPS',
    nome: 'Monitor LG 24" IPS',
    marca: 'LG',
    categoria: 'monitores',
    precoCentavos: 89900,
    estoque: 25,
    ativo: true,
    criadoEm: dataCadastro,
    atualizadoEm: dataCadastro,
  },
];