import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import Login from "./componentes/pages/Login";
import Registrar from "./componentes/pages/Registrar";
import Dashboard from "./componentes/pages/Dashboard";
import AdicionarMovimentacao from './componentes/pages/Movimentacoes/Adicionar';
import RelatorioMovimentacoes from './componentes/pages/Movimentacoes/Relatorio';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import styled from "styled-components";
import 'bootstrap/dist/css/bootstrap.min.css'


function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Login titulo='Login'/>}></Route>
          <Route path="/registrar" element={<Registrar/>}></Route>
          <Route path="/dashboard" element={<Dashboard/>}></Route>
          <Route path="/addmovimentacao" element={<AdicionarMovimentacao/>}></Route>
          <Route path="/relatoriomovimentacao" element={<RelatorioMovimentacoes></RelatorioMovimentacoes>}></Route>
        </Routes>
      </Router>
  );
}

export default App;
