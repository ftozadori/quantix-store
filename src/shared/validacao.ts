import type { z } from 'zod';
import { ErroValidacao } from './erros.ts';

export function validar<T extends z.ZodType>(schema: T, entrada: unknown): z.output<T> {
    const resultado = schema.safeParse(entrada);

    if(!resultado.success) {
        const detalhes = resultado.error.issues.map((issue) => ({
            campo: issue.path.length > 0 ? issue.path.map(String).join('.') : 'corpo',
            mensagem: issue.message,
        }));
        throw new ErroValidacao(detalhes);
    }

    return resultado.data;
}