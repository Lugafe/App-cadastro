import { useState } from 'react';
import ListaPessoas from './assets/componentes/ListaPessoas';
import FormularioPessoa from './assets/componentes/FormularioPessoa';

function App() {
  const [recarregar, setRecarregar] = useState(0);

  const handlePessoaAdicionada = () => {
    setRecarregar(prev => prev + 1);
  };

  return (
    <div>
      <h1>Cadastro de Pessoas</h1>
      <FormularioPessoa onPessoaAdicionada={handlePessoaAdicionada} />
      <ListaPessoas key={recarregar} />
    </div>
  );
}

export default App;