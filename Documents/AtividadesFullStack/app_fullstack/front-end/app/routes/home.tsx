import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Task Manager - Home" },
    { name: "description", content: "Gerencie suas tarefas de forma eficiente!" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Task Manager
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Organize suas tarefas, aumente sua produtividade e mantenha tudo sob controle
            com nosso gerenciador de tasks simples e eficiente.
          </p>
          
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <Link
              to="/tasks"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Gerenciar Tasks
            </Link>
            <a
              href="#features"
              className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-blue-600"
            >
              Saiba Mais
            </a>
          </div>
        </div>

        <div id="features" className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Funcionalidades
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">📝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Criar Tasks
              </h3>
              <p className="text-gray-600">
                Adicione facilmente novas tarefas com título e descrição detalhada.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Marcar como Concluída
              </h3>
              <p className="text-gray-600">
                Acompanhe seu progresso marcando tasks como concluídas.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">✏️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Editar e Deletar
              </h3>
              <p className="text-gray-600">
                Mantenha suas tasks sempre atualizadas com opções de edição e exclusão.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-24 bg-white rounded-2xl shadow-xl p-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Pronto para começar?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Comece a organizar suas tarefas agora mesmo!
            </p>
            <Link
              to="/tasks"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Acessar Task Manager
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
