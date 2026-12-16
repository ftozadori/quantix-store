import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import type { Express } from 'express';
import { criarApp } from '../../../src/app.ts';
import { criarProdutoRepositoryMemoria } from '../../../src/modules/produtos/infra/produto-repository-memoria.ts';
import { novoProdutoValido, paraJson, produtosTeste } from '../../fixtures/produtos.ts';

describe('Rotas de produtos', () => {
  let app: Express;

  beforeEach(() => {
    app = criarApp({ produtoRepository: criarProdutoRepositoryMemoria(produtosTeste) });
  });

  describe('GET /produtos', () => {
    it('lista todos os produtos', async () => {
      const resposta = await request(app).get('/produtos');

      expect(resposta.status).toBe(200);
      expect(resposta.body).toHaveLength(2);
    });

    it('filtra pela categoria', async () => {
      const resposta = await request(app).get('/produtos?categoria=perifericos');

      expect(resposta.status).toBe(200);
      expect(resposta.body).toEqual([paraJson(produtosTeste[1])]);
    });
  });

  describe('GET /produtos/:id', () => {
    it('retorna o produto', async () => {
      const resposta = await request(app).get('/produtos/1');

      expect(resposta.status).toBe(200);
      expect(resposta.body).toEqual(paraJson(produtosTeste[0]));
    });

    it('retorna 404 quando o produto não existe', async () => {
      const resposta = await request(app).get('/produtos/999');

      expect(resposta.status).toBe(404);
      expect(resposta.body).toEqual({ erro: 'Produto não encontrado' });
    });

    it('retorna 400 quando o id é inválido', async () => {
      const resposta = await request(app).get('/produtos/abc');

      expect(resposta.status).toBe(400);
      expect(resposta.body.detalhes).toEqual([
        { campo: 'id', mensagem: 'id deve ser um número inteiro positivo' },
      ]);
    });
  });

  describe('POST /produtos', () => {
    it('cadastra o produto e retorna 201', async () => {
      const resposta = await request(app).post('/produtos').send(novoProdutoValido);

      expect(resposta.status).toBe(201);
      expect(resposta.body).toMatchObject({ ...novoProdutoValido, id: 3, ativo: true });
      expect(resposta.headers.location).toBe('/produtos/3');
    });

    it('o produto cadastrado aparece na listagem', async () => {
      await request(app).post('/produtos').send(novoProdutoValido);

      const resposta = await request(app).get('/produtos');

      expect(resposta.body).toHaveLength(3);
    });

    it('retorna 400 com os detalhes quando os dados são inválidos', async () => {
      const resposta = await request(app)
        .post('/produtos')
        .send({ ...novoProdutoValido, nome: 'TV', precoCentavos: -1 });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe('Dados inválidos');
      expect(resposta.body.detalhes.map((d: { campo: string }) => d.campo)).toEqual(['nome', 'precoCentavos']);
    });

    it('retorna 409 quando o sku já existe', async () => {
      const resposta = await request(app)
        .post('/produtos')
        .send({ ...novoProdutoValido, sku: 'NB-TESTE-1' });

      expect(resposta.status).toBe(409);
      expect(resposta.body).toEqual({ erro: 'Já existe um produto com o SKU NB-TESTE-1' });
    });

    it('retorna 400 quando o JSON está malformado', async () => {
      const resposta = await request(app)
        .post('/produtos')
        .set('Content-Type', 'application/json')
        .send('{"nome": "Mouse"');

      expect(resposta.status).toBe(400);
      expect(resposta.body).toEqual({ erro: 'JSON inválido' });
    });

    it('retorna 400 quando o corpo não é enviado', async () => {
      const resposta = await request(app).post('/produtos');

      expect(resposta.status).toBe(400);
      expect(resposta.body.detalhes).toEqual([
        { campo: 'corpo', mensagem: expect.any(String) },
      ]);
    });
  });
});