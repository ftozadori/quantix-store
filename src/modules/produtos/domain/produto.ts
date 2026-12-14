import { z } from '../../../shared/zod.ts';

export const CATEGORIAS = [
  'notebooks',
  'smartphones',
  'monitores', 
  'perifericos',
  'audio',
  'componentes',
  'games',
  'acessorios',
] as const;

export const dadosProdutosSchema = z.object({
  sku: z
    .string()
    .trim()
    .toUpperCase()
    .min(3, 'sku deve ter pelo menos 3 caracteres')
    .max(30, 'sku deve ter no máximo 30 caracteres')
    .regex(/^[A-Z0-9]+(-[A-Z0-9]+)*$/, 'sku deve conter apenas letras, números e hífens (ex.: NB-DELL-15)'),
  nome: z
    .string()
    .trim()
    .min(3, 'nome deve ter pelo menos 3 caracteres')
    .max(120, 'nome deve ter no máximo 120 caracteres'),
descricao: z
    .string()
    .trim()
    .max(2000, 'descricao deve ter no máximo 2000 caracteres')
    .optional(),
  marca: z
    .string()
    .trim()
    .min(2, 'marca deve ter pelo menos 2 caracteres')
    .max(60, 'marca deve ter no máximo 60 caracteres'),
  categoria: z.enum(CATEGORIAS, `categoria deve ser uma destas: ${CATEGORIAS.join(', ')}`),
  precoCentavos: z
    .number()
    .int('precoCentavos deve ser um número inteiro')
    .positive('precoCentavos deve ser maior que zero'),
  estoque: z
    .number()
    .int('estoque deve ser um número inteiro')
    .min(0, 'estoque não pode ser negativo'),
});

export type DadosProduto = z.output<typeof dadosProdutosSchema>;

export type Produto = DadosProduto & {
  id: number;
  ativo: boolean
  criadoEm: Date;
  atualizadoEm: Date;
};