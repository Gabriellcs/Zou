import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import {
  getAnimals,
  createAnimal,
  deleteAnimal,
  updateAnimal,
} from '../services/api';

//formato de dados inicial
const initialFormData = {
  name: '',
  species: '',
  type: '',
  quantity: '',
  average_weight: '',
};

export default function AnimalsPage() {
  const [animals, setAnimals] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState('');
  const [editingAnimal, setEditingAnimal] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState(null);

  // Mostrar a mensagem
  const showFeedback = (text, colorClass) => {
    setFeedbackMsg({ text, colorClass });
    setTimeout(() => {
      setFeedbackMsg(null);
    }, 3000);
  };

  //Ao fechar modal apaga tudo
  const handleCloseModal = () => {
    setFormData(initialFormData);
    setError('');
    setIsModalOpen(false);
    setEditingAnimal(null);
  };
  //Editar Animais
  const handleEdit = (animal) => {
    setEditingAnimal(animal);
    setIsModalOpen(true);
  };

  async function fetchAnimals() {
    try {
      const data = await getAnimals();
      setAnimals(data);
    } catch (err) {
      console.error('Erro ao buscar animais:', err);
    }
  }

  useEffect(() => {
    if (editingAnimal) {
      setFormData({
        name: editingAnimal.name || '',
        species: editingAnimal.species || '',
        type: editingAnimal.type || '',
        quantity: editingAnimal.quantity || '',
        average_weight: editingAnimal.average_weight || '',
      });
    } else {
      setFormData(initialFormData);
    }
  }, [editingAnimal]);

  useEffect(() => {
    fetchAnimals();
  }, []);

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Tem certeza que deseja excluir este animal?',
    );

    if (!confirmDelete) return;

    try {
      await deleteAnimal(id);
      fetchAnimals();
      showFeedback('Animal excluído com sucesso!', 'bg-red-500');
    } catch (err) {
      showFeedback('Erro ao excluir animal.', 'bg-red-600');
    }
  }

  // Função handleChange unificada (Gerencia inputs normais e a regra do 'individual')
  function handleChange(e) {
    const { name, value } = e.target;

    // Se mudar para individual, força quantidade 1
    if (name === 'type' && value === 'individual') {
      setFormData({
        ...formData,
        type: value,
        quantity: 1,
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    // Lote deve ser > 1
    if (formData.type === 'batch' && Number(formData.quantity) < 2) {
      setError('Lote deve ter quantidade maior que 1');
      return;
    }

    if (Number(formData.average_weight) < 0) {
      setError('O peso médio não pode ser negativo.');
      return;
    }

    try {
      const payload = {
        name: formData.name,
        species: formData.species,
        type: formData.type,
        quantity: Number(formData.quantity), // Converte para Inteiro
        average_weight: Number(formData.average_weight) || 0, // Converte para Decimal
      };

      // Verifica se está editando ou criando
      if (editingAnimal) {
        await updateAnimal(editingAnimal.id, payload);
        showFeedback('Animal atualizado com sucesso!', 'bg-blue-500');
      } else {
        await createAnimal(payload);
        showFeedback('Animal cadastrado com sucesso!', 'bg-emerald-500');
      }

      setIsModalOpen(false);
      setEditingAnimal(null); // Importante limpar o estado após salvar
      fetchAnimals();
      setFormData(initialFormData);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Erro ao salvar animal');
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white p-10">
      {/* Alerta de Feedback */}
      {feedbackMsg && (
        <div
          className={`
            fixed top-10 left-1/2 -translate-x-1/2 z-50 
            px-6 py-3 rounded-xl shadow-2xl font-semibold tracking-wide
            animate-fadeIn transition-all duration-300
            ${feedbackMsg.colorClass}
          `}
        >
          {feedbackMsg.text}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-bold tracking-wide">Animais</h1>
        <button
          onClick={() => {
            setError('');
            setIsModalOpen(true);
          }}
          className="
            flex items-center gap-2
            bg-emerald-500 hover:bg-emerald-600
            px-5 py-2 rounded-xl
            font-semibold
            transition-all duration-300
            shadow-lg hover:scale-105
          "
        >
          <Plus size={20} />
          Cadastrar
        </button>
      </div>

      {/* Tabela */}
      <div
        className="
        bg-zinc-800/40 backdrop-blur-sm
        border border-zinc-700
        rounded-2xl
        overflow-hidden
        shadow-lg
      "
      >
        <table className="w-full text-left">
          <thead className="bg-zinc-800/60 text-zinc-300">
            <tr>
              <th className="p-4">Nome</th>
              <th className="p-4">Espécie</th>
              <th className="p-4">Tipo</th>
              <th className="p-4">Quantidade</th>
              <th className="p-4">Peso Médio</th>
              <th className="p-4 text-center">Ações</th>
            </tr>
          </thead>

          <tbody>
            {animals.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-zinc-500">
                  Nenhum animal cadastrado ainda.
                </td>
              </tr>
            )}

            {animals.map((animal) => (
              <tr
                key={animal.id}
                className="
                  border-t border-zinc-700
                  hover:bg-zinc-800/60
                  transition-colors
                "
              >
                <td className="p-4">{animal.name}</td>
                <td className="p-4">{animal.species}</td>
                <td className="p-4">
                  {animal.type === 'individual' ? 'Individual' : 'Lote'}
                </td>
                <td className="p-4">{animal.quantity}</td>
                <td className="p-4">{animal.average_weight} kg</td>

                <td className="p-4">
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(animal)}
                      className="
                        bg-blue-500/20 hover:bg-blue-500/40
                        border border-blue-500/30
                        p-2 rounded-lg
                        transition-all
                      "
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      onClick={() => handleDelete(animal.id)}
                      className="
                        bg-red-500/20 hover:bg-red-500/40
                        border border-red-500/30
                        p-2 rounded-lg
                        transition-all
                      "
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal Estrutura */}
      {isModalOpen && (
        <div
          className="
      fixed inset-0
      bg-black/60 backdrop-blur-sm
      flex items-center justify-center
      z-50
    "
        >
          <div
            className="
        bg-zinc-900
        border border-zinc-700
        rounded-2xl
        p-8 w-full max-w-lg
        shadow-2xl
        animate-fadeIn
      "
          >
            <h2 className="text-xl font-bold mb-4">
              {editingAnimal ? 'Editar Animal' : 'Cadastrar Animal'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="name"
                placeholder="Nome"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
              />

              <input
                name="species"
                placeholder="Espécie"
                value={formData.species}
                onChange={handleChange}
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
              />

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="" disabled>
                  Selecione o tipo
                </option>
                <option value="individual">Individual</option>
                <option value="batch">Lote</option>
              </select>

              <input
                type="number"
                name="quantity"
                placeholder="Quantidade"
                value={formData.quantity}
                onChange={handleChange}
                disabled={formData.type === 'individual'}
                required
                className={`w-full border rounded-lg px-4 py-2 focus:outline-none transition-all
                  ${
                    formData.type === 'individual'
                      ? `bg-zinc-900 border-zinc-800 text-zinc-500`
                      : `bg-zinc-800 border-zinc-700 focus:border-emerald-500`
                  }
                `}
              />

              <input
                type="number"
                step="0.1"
                min="0"
                name="average_weight"
                placeholder="Peso médio (kg)"
                value={formData.average_weight}
                onChange={handleChange}
                required
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-2 focus:outline-none focus:border-emerald-500"
              />

              {/* Erro: lote deve ser > 1 */}
              {error && (
                <div className="bg-red-500/20 border border-red-500/40 text-red-300 px-4 py-2 rounded-lg mb-4 text-sm">
                  {error}
                </div>
              )}

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="
              px-4 py-2 rounded-lg
              bg-zinc-700 hover:bg-zinc-600
              transition
            "
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="
              px-4 py-2 rounded-lg
              bg-emerald-500 hover:bg-emerald-600
              font-semibold
              transition
            "
                >
                  {editingAnimal ? 'Salvar Alterações' : 'Cadastrar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
