import type { Produto } from './produto.ts';

export type FiltroProdutos = {
    categoria?: string;
};

export interface ProdutoRepository {
    listar(filtro: FiltroProdutos): Promise<Produto[]>;
    buscarPorId(id: number): Promise<Produto | undefined>; 
}