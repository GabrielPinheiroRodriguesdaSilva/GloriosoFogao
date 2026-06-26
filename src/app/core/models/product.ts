export interface Categoria {
  categoriaId: number;
  categoriaNome: string;
  categoriaDescricao: string;
  categoriaStatus: number;
}

export interface Produto {
  produtoId: number;
  produtoNome: string;
  produtoDescricao: string;
  produtoPreco: number;
  produtoEstoque: number;
  produtoImagem: string;
  produtoStatus: number;
  categoria: Categoria;
}
