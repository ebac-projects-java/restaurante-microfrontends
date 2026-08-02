        import React from "react";

const pratos = [
  {
    id: 1,
    nome: "Pizza Calabresa",
    descricao: "Molho de tomate, queijo e calabresa."
  },
  {
    id: 2,
    nome: "Hambúrguer Artesanal",
    descricao: "Pão brioche, hambúrguer e queijo."
  },
  {
    id: 3,
    nome: "Salada Caesar",
    descricao: "Alface, frango e molho Caesar."
  }
];

export default function App() {
  const adicionarPedido = (prato) => {
    window.dispatchEvent(
      new CustomEvent("pedido:add", {
        detail: prato
      })
    );
  };

  return (
    <div>
      <h2>Cardápio</h2>

      {pratos.map((prato) => (
        <div
          key={prato.id}
          style={{
            border: "1px solid #ccc",
            marginBottom: 15,
            padding: 15
          }}
        >
          <h3>{prato.nome}</h3>

          <p>{prato.descricao}</p>

          <button
            onClick={() => adicionarPedido(prato)}
          >
            Adicionar ao pedido
          </button>
        </div>
      ))}
    </div>
  );
}