import { criarApp } from './app.ts';
import { criarProdutoRepositoryMemoria } from './modules/produtos/infra/produto-repository-memoria.ts';
import { produtosMock } from './modules/produtos/infra/produtos-mock.ts';

const PORTA = Number(process.env.PORT ?? 3000);

const app = criarApp({
  produtoRepository: criarProdutoRepositoryMemoria(produtosMock),
});

app.listen(PORTA, () => console.log(`QuantixStore rodando em http://localhost:${PORTA}`));