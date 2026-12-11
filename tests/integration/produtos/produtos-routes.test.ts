import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { Express } from 'express';
import { criarApp } from '../../../src/app.ts';
import { criarProdutoRepositoryMemoria } from '../../../src/modules/produtos/infra/produto-repository-memoria.ts';
import type { Produto } from '../../../src/modules/produtos/domain/produto.ts';

const produtosTeste: Produto[] = [
  { id: 1, nome: 'Notebook Teste', categoria: 'notebooks', precoCentavos: 300000, estoque: 5 },
  { id: 2, nome: 'Mouse Teste', categoria: 'perifericos', precoCentavos: 10000, estoque: 50 },
];

describe('Rotas de produtos', () => {
  let app: Express;

  beforeEach(() => {
    app = criarApp({ produtoRepository: criarProdutoRepositoryMemoria(produtosTeste) });
  });

  it('GET /produtos lista todos os produtos', async () => {
    const resposta = await request(app).get('/produtos');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toHaveLength(2);
  });

  it('GET /produtos?categoria filtra pela categoria', async () => {
    const resposta = await request(app).get('/produtos?categoria=perifericos');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual([produtosTeste[1]]);
  });

  it('GET /produtos/:id retorna o produto', async () => {
    const resposta = await request(app).get('/produtos/1');

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual(produtosTeste[0]);
  });

  it('GET /produtos/:id retorna 404 quando o produto não existe', async () => {
    const resposta = await request(app).get('/produtos/999');

    expect(resposta.status).toBe(404);
    expect(resposta.body).toEqual({ erro: 'Produto não encontrado' });
  });

  it('GET /produtos/:id retorna 400 quando o id é inválido', async () => {
    const resposta = await request(app).get('/produtos/abc');

    expect(resposta.status).toBe(400);
  });
});