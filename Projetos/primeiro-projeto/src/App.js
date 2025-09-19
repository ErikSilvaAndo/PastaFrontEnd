import './App.css';
import Topo from './componentes/topo'
import BoasVindas from './componentes/BoasVindas';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {

  // const estilo = {
  //   h1: {color: 'red'}
  return (

    <>
    <Router>
      <Routes>
        <Route path='/' element={<Topo />}></Route>
        <Route path='/success' element={<BoasVindas />}></Route>
      </Routes>
    </Router>
    </>


    
  //   <div>
  //  <h1 style={estilo.h1}>Meu projeto React</h1>
  //  <p>Estou aprendendo React</p>
  //  <p className='teste'>Editar somente um local basta usar "className"</p>
  //  <img src={foto}></img>
  //  </div>
  );
}

export default App;
