import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";

const produtos = [
  {
    id: 1,
    nome: "Camiseta Básica",
    preco: 59.9,
    imagem: "https://via.placeholder.com/200x200.png?text=Camiseta",
  },
  {
    id: 2,
    nome: "Tênis Esportivo",
    preco: 199.9,
    imagem: "https://via.placeholder.com/200x200.png?text=T%C3%AAnis",
  },
  {
    id: 3,
    nome: "Relógio Digital",
    preco: 149.9,
    imagem: "https://via.placeholder.com/200x200.png?text=Rel%C3%B3gio",
  },
  {
    id: 4,
    nome: "Boné Casual",
    preco: 79.9,
    imagem: "https://via.placeholder.com/200x200.png?text=Bon%C3%A9",
  },
];

export default function App() {
  const [carrinho, setCarrinho] = useState([]);

  const adicionarAoCarrinho = (produto) => {
    setCarrinho((prev) => [...prev, produto]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100">
      {/* Cabeçalho */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold text-amber-700">🛍️ Mini Loja</h1>
        <div className="flex items-center space-x-2">
          <ShoppingCart className="text-amber-700" />
          <span className="font-semibold">{carrinho.length}</span>
        </div>
      </header>

      {/* Lista de produtos */}
      <main className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center"
          >
            <img
              src={produto.imagem}
              alt={produto.nome}
              className="w-40 h-40 object-cover rounded-md mb-4"
            />
            <h2 className="text-lg font-semibold">{produto.nome}</h2>
            <p className="text-amber-700 font-bold mb-3">
              R$ {produto.preco.toFixed(2)}
            </p>
            <button
              onClick={() => adicionarAoCarrinho(produto)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition"
            >
              Adicionar ao carrinho
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}