export default function Home() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold text-purple-700">
        BeautyHub
      </h1>

      <p className="mt-4 text-xl text-gray-600 text-center">
        Seu catálogo inteligente para vender mais.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-purple-700 text-white px-6 py-3 rounded-xl">
          Criar minha loja
        </button>

        <button className="border border-purple-700 text-purple-700 px-6 py-3 rounded-xl">
          Entrar
        </button>
      </div>

      <div className="mt-16 grid grid-cols-3 gap-6 text-center">
        <div>
          📦
          <p>Estoque</p>
        </div>

        <div>
          🛒
          <p>Pedidos</p>
        </div>

        <div>
          👥
          <p>Clientes</p>
        </div>
      </div>
    </main>
  );
}
