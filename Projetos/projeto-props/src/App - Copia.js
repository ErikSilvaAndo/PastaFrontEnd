import Produto from "./componentes/Produto";
import './App.css';

function App() {
  const produtos =[
    {id: 1, nome: "Notebook", preco: 2000},
    {id: 2, nome: "Smartphone", preco: 1000},
    {id: 3, nome: "Tablet", preco: 500},
    {id: 4, nome: "Marmita", preco: 30}
  ]
  return ( 
    <div>
      <h1>Lista de produtos</h1>
      {
        produtos.map((produto) => (
          <Produto nome={produto.nome} preco={produto.preco}/>
        ))
      }
    </div>
  );
}

export default App;
