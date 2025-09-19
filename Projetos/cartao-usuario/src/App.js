import Usuario from './componentes/CartUsuario';
import styled from 'styled-components';

const H1 = styled.h1`
  text-align: center;
`;

function App() {
  const usuarios = [
    { nome: 'João', idade: 25, profissao: 'Engenheiro' },
    { nome: 'Maria', idade: 30, profissao: 'Médica' },
    { nome: 'José', idade: 40, profissao: 'Professor' }
  ];

  return (
    <div>
      <H1>Lista de usuário</H1>
      {
        usuarios.map((usuario) => (
          <Usuario nome={usuario.nome} idade={usuario.idade} profissao={usuario.profissao} />
        ))
      }
    </div>
  );
}

export default App;
