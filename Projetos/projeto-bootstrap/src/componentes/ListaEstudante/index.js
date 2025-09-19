import Table from 'react-bootstrap/Table';
import styled from 'styled-components';
import Raphael from '../imagens/Raphael.jpg'
import Vinicius from '../imagens/Vinicius.jpg'
import Genesis from '../imagens/Genesis.png'
import Angelo from '../imagens/Angelo.webp'
import Moises from '../imagens/Moises.jpg'
import Erik from '../imagens/Erik.jpg'

const Imagem = styled.img`
    width: 100px;
    height: 100px;
`;


function ListaEstudante() {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th></th>
          <th>Nome</th>
          <th>Endereço</th>
          <th>RA</th>
          <th>Telefone</th>
          <th>E-mail</th>
          <th>Foto</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Rphael</td>
          <td>Andradina</td>
          <td>Não matrículado</td>
          <td>4002-8922</td>
          <td>raphinha@gmail.com</td>
          <td><Imagem src={Raphael}></Imagem></td>
        </tr>
        <tr>
          <td>2</td>
          <td>Vinícius</td>
          <td>Araçatuba</td>
          <td>Não matrículado</td>
          <td>4002-8922</td>
          <td>vinicindugrau_19@outlook.com</td>
          <td><Imagem src={Vinicius}></Imagem></td>
        </tr>
        <tr>
          <td>3</td>
          <td>Genesis</td>
          <td>Andradina</td>
          <td>Não matrículado</td>
          <td>4002-8922</td>
          <td>genesinho@yahoo.com</td>
          <td><Imagem src={Genesis}></Imagem></td>
        </tr>
        <tr>
          <td>4</td>
          <td>Angelo</td>
          <td>Araçatuba</td>
          <td>Não matrículado</td>
          <td>4002-8922</td>
          <td>angelinho@hotmail.com</td>
          <td><Imagem src={Angelo}></Imagem></td>
        </tr>
        <tr>
          <td>5</td>
          <td>Moises</td>
          <td>Buracopolis</td>
          <td>Corujinha</td>
          <td>Não tem</td>
          <td>moises@gmail.com</td>
          <td><Imagem src={Moises}></Imagem></td>
        </tr>
        <tr>
          <td>6</td>
          <td>Erik</td>
          <td>Buracopolis</td>
          <td>Sesi</td>
          <td>4002-8922</td>
          <td>erik@gmail.com</td>
          <td><Imagem src={Erik}></Imagem></td>
        </tr>
      </tbody>
    </Table>
  );
}

export default ListaEstudante;