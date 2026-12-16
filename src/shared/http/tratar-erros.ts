import type { ErrorRequestHandler } from 'express';
import { ErroDominio, type TipoErro } from '../erros.ts';

const statusPorTipo: Record<TipoErro, number> = {
  VALIDACAO: 400,
  NAO_ENCONTRADO: 404,
  CONFLITO: 409,
};

export const tratarErros: ErrorRequestHandler = (erro, _req, res, _next) => {
  if (erro instanceof ErroDominio) {
    const corpo = erro.detalhes.length > 0
      ? { erro: erro.message, detalhes: erro.detalhes }
      : { erro: erro.message };
    res.status(statusPorTipo[erro.tipo]).json(corpo);
    return;
  }

  if (erro instanceof SyntaxError) {
    res.status(400).json({ erro: 'JSON inválido' });
    return;
  }

  console.error(erro);
  res.status(500).json({ erro: 'Erro interno do servidor' });
};