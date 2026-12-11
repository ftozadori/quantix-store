import type { Produto } from '../domain/produto.ts';

export const produtosMock: Produto[] = [
  { id: 1, nome: 'Notebook Dell Inspiron 15', categoria: 'notebooks', precoCentavos: 389990, estoque: 12 },
  { id: 2, nome: 'Mouse Logitech G203', categoria: 'perifericos', precoCentavos: 12990, estoque: 80 },
  { id: 3, nome: 'Monitor LG 24" IPS', categoria: 'monitores', precoCentavos: 89900, estoque: 25 },
];