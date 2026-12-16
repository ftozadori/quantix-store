import { ErroDominio } from "../../../shared/erros.ts";

export class ProdutoNaoEncontradoError extends ErroDominio {
    constructor() {
        super('NAO_ENCONTRADO', 'Produto não encontrado');
    }
}

export class SkuDuplicadoError extends ErroDominio {
    constructor(sku: string) {
        super('CONFLITO', `Já existe um produto com o SKU ${sku}`);
    }
}