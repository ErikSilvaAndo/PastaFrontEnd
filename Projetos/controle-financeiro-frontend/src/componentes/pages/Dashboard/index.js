import { useState, useEffect } from "react";
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import Logo from '../../imagens/logo.png'
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import GraficoTipoPagto from '../../graficoTipoPagto/grafico/TipoPagto'
import TipoMovimentacao from "../../graficoTipoPagto/grafico/TipoMovimentacao";
import GraficoExercicio from "../../graficoTipoPagto/grafico/graficoExercicio";

const fetchMovimentacoes = async () => {
    try {
        const usuarioString = localStorage.getItem('usuario');
        if (!usuarioString) {
            console.log('Usuario não encontrado no localStorage');
            return [];
        }

        const usuario = JSON.parse(usuarioString);
        const usuarioId = usuario.id;

        const resposta = await fetch(`http://localhost:3000/movimentacoes/selecionarPorId/${usuarioId}`);

        if (!resposta.ok) {
            throw new Error('Não há movimentações cadastradas');
        }
        const dados = await resposta.json();
        return dados;
    } catch (erro) {
        console.log('Descrição do erro ', erro);
        throw erro;
    }
}

const Img = styled.img`
    width: 70px;
`;

const Button = styled.button`
    background-color: #131D47;
    color: #fff;
    font-weight: bold;
    border: 1px solid #fff;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 16px;
    transition: all 0.3s ease;

    &:hover {
        color: #fff;
        border: 1px solid #fff;
        background-color: #131D47;
        transform: scale(1.05);
        box-shadow: 0 0 10px rgb(46, 55, 95);
    }
        &:focus {
        background-color: #131D47;
        color: #fff;
        border: 1px solid #fff;
        outline: none;
        box-shadow: 0 0 0 3px rgb(46, 55, 95);
    }

`;

const Div = styled.div`
    background: linear-gradient(to right, #131D47,rgb(46, 55, 95), #131D47);
    min-width: 100vw;
    min-height: 100vh;
`;

const DivLink = styled.div`
        display: flex;
        justify-content: center;
        align-items: center;
`;

const TituloTabela = styled.h2`
    color: white
`;

const A = styled.a`
    text-decoration: none;
    color: #fff;
    font-size: 28px;
    transition: 0.3s;
    
    &:hover {
    transform: scale(1.1);
}
    font-weight: bold;
`;

const DivTotalEntradas = styled.div`
    background-color:rgb(123, 136, 186);
    color: #fff
`;

const DivTotalSaidas = styled.div`
    background-color:rgb(8, 13, 35);
    color: #fff
`;

const DivOQueSobrou = styled.div`
    background-color:#131D47;
    color: #fff
`;

const DivTituloTabela = styled.div`
    display: flex;
    justify-content: center;
`;

const Tr = styled.tr`

`;

const DivTabela = styled.div`
`;

const Table = styled.table`
`;

const TituloBemVindo = styled.h5`
    color: white;
`;

export default function Dashboard(){
    const [movimentacoes, setMovimentacoes] = useState([]);
    const [totalEntradas, setTotalEntradas] = useState(0);
    const [totalSaidas, setTotalSaidas] = useState(0);
    const [data, setData] = useState('');
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(null)

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem('usuario');
        navigate('/')
    }

    const usuariosString = localStorage.getItem('usuario')
    const usuario = JSON.parse(usuariosString)

    // const usuario = JSON.parse(localStorage.getItem('usuario'));

    useEffect(() => {
        const carregarMovimentacoes = async () => {
            try {
                setLoading(true)
                setErro(null)
                const dados = await fetchMovimentacoes();//estava com usuario.id
                setMovimentacoes(dados);
            } catch (erro) {
                console.log('Erro ao buscar movimentações', erro);
                setErro('Erro ao buscar movimentações'+ erro)
            }finally{
                setLoading(false)
            }
        }
        carregarMovimentacoes();
    }, [])
    
    useEffect(() => {
        let entradas = 0;
        let saidas = 0;
        movimentacoes.forEach((mov) => {
            if(mov.tipo === 'entrada'){
                entradas += Number(mov.valor);
                setTotalEntradas(entradas);
            }else if(mov.tipo === 'saida'){
                saidas += Number(mov.valor);
                setTotalSaidas(saidas);
            }
        })
        setTotalEntradas(entradas);
        setTotalSaidas(saidas);
    },[movimentacoes])

    return(
            <Div className="container">
                <div className="row">
                    <main>
                        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-center pt-3 pb-2 mb-3 border-bottom">
                    <DivLink>
                        <A href="/" onClick={logout}>←Sair</A>
                    </DivLink>
                            {
                            usuario && ( <TituloBemVindo>Bem vindo(a) <i style={{ color: '#F23030' }}>{usuario.nome}</i></TituloBemVindo>
                            )}
                            <div className="btn-toolbar mb-2 mb-md-0">
                                <div className="dropdown" style={{marginRight: '10px'}}>
                                    <Button className="btn btn-warning dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Movimentações</Button>
                                    <ul className="dropdown-menu">
                                        <li><Link className="dropdown-item" to="/addmovimentacao">Adicionar</Link></li>
                                        <li><Link className="dropdown-item" to="/relatoriomovimentacao">Relatório</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-4">
                                <div className="card">
                                    <DivTotalEntradas className="card-body">
                                        <h5 className="card-title">Total de Entradas</h5>
                                        <p className="card-text">R$ {totalEntradas},00</p>
                                    </DivTotalEntradas>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <DivTotalSaidas  className="card-body">
                                        <h5 className="card-title">Total de Saídas</h5>
                                        <p className="card-text">R${totalSaidas},00</p>
                                    </DivTotalSaidas>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <DivOQueSobrou className="card-body">
                                        <h5 className="card-title">Saldo</h5>
                                        <p className="card-text">R${totalEntradas - totalSaidas},00</p>
                                    </DivOQueSobrou>
                                </div>
                            </div>
                        </div>
                        <DivTituloTabela>
                            <TituloTabela>Relatório</TituloTabela>
                        </DivTituloTabela>
                        <DivTabela className="table-responsive">
                            <Table className="table table-striped table-sm">
                                <thead>
                                    <Tr>
                                        <th scope="#">Data</th>
                                        <th scope="#">Descrição</th>
                                        <th scope="#">Valor</th>
                                        <th scope="#">Movimentações</th>
                                    </Tr>
                                </thead>
<tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="text-center">Carregando movimentações...</td>
                                    </tr>
                                ) : erro ? (
                                    <tr>
                                        <td colSpan="4" className="text-center text-danger">{erro}</td>
                                    </tr>
                                ) : movimentacoes.length === 0 ? ( // <-- AQUI ESTÁ A MUDANÇA CRÍTICA
                                    <tr>
                                        <td colSpan="4" className="text-center">
                                            <div className="alert alert-danger" role="alert">
                                                Ainda não há movimentações cadastradas
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    movimentacoes.map((mov) => {
                                        const dataFormatada = new Date(mov.data_movimentacao).toLocaleDateString('pt-BR', { timeZone: 'UTC' });
                                        return (
                                            <tr key={mov.id} className={mov.tipo === 'saida' ? 'table-danger-subtle' : 'table-success-subtle'}>
                                                <td>{dataFormatada !== 'Invalid Date' ? dataFormatada : 'Data Inválida'}</td>
                                                <td>{mov.descricao}</td>
                                                <td className={`text-start fw-bold ${mov.tipo === 'saida' ? 'text-danger' : 'text-success'}`}>
                                                    {mov.tipo === 'saida' ? '-' : '+'} {Number(mov.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </td>
                                                <td>
                                                    <span className={`badge ${mov.tipo === 'saida' ? 'bg-warning text-dark' : 'bg-success'}`}>
                                                        {mov.tipo.charAt(0).toUpperCase() + mov.tipo.slice(1)}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                            </Table>
                        </DivTabela>
                </main>
                                <GraficoTipoPagto id={usuario?.id}  />
                                <TipoMovimentacao id={usuario?.id}/>
                                <GraficoExercicio id={usuario?.id}/>
            </div>
        </Div>
    )
}