import { useEffect, useState } from 'react';
import type { Pessoa } from '../types/pessoa';

function ListaPessoas() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/pessoas')
      .then(response => {
        if (!response.ok) {
          throw new Error('Erro ao carregar pessoas');
        }
        return response.json();
      })
      .then(data => {
  setPessoas(data);
  setLoading(false);
})
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Carregando...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Lista de Pessoas</h2>

      {pessoas.length === 0 ? (
        <p>Nenhuma pessoa cadastrada</p>
      ) : (
        <ul>
          {pessoas.map((pessoa, index) => (
            <li key={index}>
              {pessoa.nome} - {pessoa.telefone} - {pessoa.cpf}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaPessoas;