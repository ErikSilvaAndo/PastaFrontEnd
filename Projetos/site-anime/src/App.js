import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CadastroPessoa from "./componentes/cadastro";
import Animes from "./componentes/tela";
import ListaSimples from "./componentes/ListaSimples";
import ListaForEach from "./componentes/ListaForEach";
import ListaMap from "./componentes/ListaMap";

function App() {
  return (
    <>
      {/* <Router>
        <Routes>
          <Route path="/" element={<CadastroPessoa/>} ></Route>
          <Route path="/success" element={<Animes/>}></Route>
        </Routes>
      </Router> */}
        <ListaSimples></ListaSimples>
        <ListaForEach></ListaForEach>
        <ListaMap></ListaMap>
    </>
  );
}

export default App;
