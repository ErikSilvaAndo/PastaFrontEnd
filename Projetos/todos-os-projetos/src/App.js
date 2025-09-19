import styled from 'styled-components';
import Props from "./componentes/props/index"
import StyledComponents from "./componentes/styled-components";
import Responsividade from "./componentes/responsividade";
import ExercicioResponsividade from "./componentes/exercicioResponsividade";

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
    <>
    <div>
      <StyledComponents />
    </div>
    <div>
      <Responsividade/>
    </div>
    <div>
      <ExercicioResponsividade />
    </div>
     <div>
      <H1>Lista de usuário</H1>
      {
        usuarios.map((usuario) => (
          <Props nome={usuario.nome} idade={usuario.idade} profissao={usuario.profissao} />
        ))
      }
    </div>
    </>
  );
}

export default App;

