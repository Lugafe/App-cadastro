import { useState } from 'react';
import type { Pessoa } from '../types/pessoa'; // ajuste o caminho conforme necessário

interface FormularioProps {
  onPessoaAdicionada: () => void;
}

function FormularioPessoa({ onPessoaAdicionada }: FormularioProps) {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnviando(true);
    setErro('');

    try {
      const response = await fetch(
        `http://localhost:8000/pessoas?nome=${encodeURIComponent(nome)}&telefone=${encodeURIComponent(telefone)}&cpf=${encodeURIComponent(cpf)}`,
        { method: 'POST' }
      );

      if (!response.ok) {
        throw new Error('Erro ao cadastrar pessoa');
      }

      setNome('');
      setTelefone('');
      setCpf('');
      onPessoaAdicionada();
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nova Pessoa</h2>
      <div>
        <label>Nome:</label>
        <input type="text" value={nome} onChange={e => setNome(e.target.value)} required />
      </div>
      <div>
        <label>Telefone:</label>
        <input type="text" value={telefone} onChange={e => setTelefone(e.target.value)} required />
      </div>
      <div>
        <label>CPF:</label>
        <input type="text" value={cpf} onChange={e => setCpf(e.target.value)} required />
      </div>
      <button type="submit" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Cadastrar'}
      </button>
      {erro && <p style={{ color: 'red' }}>{erro}</p>}
    </form>
  );
}

export default FormularioPessoa;