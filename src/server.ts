import { createServer, type ServerResponse } from 'node:http';
import { produtos } from './data/produtos.ts';

const PORTA = Number(process.env.PORT ?? 3000);

function enviarJson(res: ServerResponse, status: number, corpo: unknown): void {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(corpo));
}

const servidor = createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/produtos') {
    const categoria = url.searchParams.get('categoria');
    const lista = categoria ? produtos.filter((p) => p.categoria === categoria) : produtos;
    return enviarJson(res, 200, lista);
  }

  const match = url.pathname.match(/^\/produtos\/(\d+)$/);
  if (req.method === 'GET' && match) {
    const produto = produtos.find((p) => p.id === Number(match[1]));
    if (!produto) return enviarJson(res, 404, { erro: 'Produto não encontrado' });
    return enviarJson(res, 200, produto);
  }

  enviarJson(res, 404, { erro: 'Rota não encontrada' });
});

servidor.listen(PORTA, () => console.log(`VoltStore rodando em http://localhost:${PORTA}`));