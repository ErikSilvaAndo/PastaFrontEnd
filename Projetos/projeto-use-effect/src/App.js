import React from "react";
import styled from "styled-components";
import { ProvedorImagem } from "./useEffectcontexto/ContextoImagem";
import ListaImagem from "./componentes/useEffectListaImagem";
import Topo from "./componentes/contador/botaoincremento"

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px
`;

function App() {
  return (
    <>
    <Topo/>
          <ProvedorImagem>
        <Container>
          <h1>Galeria de imagens</h1>
          <ListaImagem/>
        </Container>
      </ProvedorImagem>
    </>

  );
}

export default App;
