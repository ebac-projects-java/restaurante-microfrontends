import React, { useEffect, useState } from "react";

export default function App() {

  const [pedido, setPedido] = useState([]);

  useEffect(() => {

    function adicionar(event) {

      setPedido((atual) => [
        ...atual,
        event.detail
      ]);

    }

    window.addEventListener(
      "pedido:add",
      adicionar
    );

    return () =>
      window.removeEventListener(
        "pedido:add",
        adicionar
      );

  }, []);

  return (
    <div>

      <h2>Meu Pedido</h2>

      {pedido.length === 0 && (
        <p>Nenhum item adicionado.</p>
      )}

      {pedido.map((item, index) => (

        <div
          key={index}
          style={{
            border: "1px solid #ccc",
            marginBottom: 10,
            padding: 10
          }}
        >
          {item.nome}
        </div>

      ))}

      <hr />

      <strong>

        Total de itens: {pedido.length}

      </strong>

    </div>
  );
}