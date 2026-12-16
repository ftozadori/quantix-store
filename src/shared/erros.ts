import type { DeeplyAllowMatchers } from "vitest";

export type TipoErro = 'VALIDACAO' | 'NAO_ENCONTRADO' | 'CONFLITO';

export type DetalheErro = {
    campo: string;
    mensagem: string;
};

export class ErroDominio extends Error {
    readonly tipo: TipoErro;
    readonly detalhes: DetalheErro[];

    constructor(tipo: TipoErro, mensagem: string, detalhes: DetalheErro[] = []){
        super(mensagem);
        this.name = new.target.name;
        this.tipo = tipo;
        this.detalhes = detalhes;
    }
}

export class ErroValidacao extends ErroDominio{
    constructor(detalhes: DetalheErro[]) {
        super('VALIDACAO', 'Dados inválidos', detalhes);
    }
}