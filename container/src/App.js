import React, { Suspense } from "react";

const Cardapio = React.lazy(() =>
  import("cardapio/Cardapio")
);

const Pedido = React.lazy(() =>
  import("pedido/Pedido")
);

export default function App() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>🍽 Restaurante Micro Frontends</h1>

      <h2>Container</h2>

      <hr />

      <Suspense fallback={<p>Carregando cardápio...</p>}>
        <Cardapio />
      </Suspense>

      <hr />

      <Suspense fallback={<p>Carregando pedido...</p>}>
        <Pedido />
      </Suspense>
    </div>
  );
}