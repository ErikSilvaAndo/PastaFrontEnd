import React, { useState, useEffect } from "react";
import 'bootstrap-icons/font/bootstrap-icons.css'
import { Link } from "react-router-dom";
import styled from "styled-components";
import { ptBR } from "date-fns/locale";

const Div = styled.div`
    background: linear-gradient(to right, #131D47,rgb(46, 55, 95));
    min-height: 100vh;
`;

const DIv = styled.div`
    width: 90%
`;

const DIV = styled.div`
    display: flex;
    justify-content: center;
`;

const TituloRelatorio = styled.h2`
    color: #fff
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

const DivLink = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    color: #fff;
    margin-bottom: 20px;
`;

const DivTopo = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 20px;
`;

const DivSair = styled.div`
  position: absolute;
  left: 20px;
  top: 20px;
`;

const atualizarMovimentacaoApi = async(id, dadosMovimentacao) => {
    try{
        const carregar ={
            ...dadosMovimentacao,
            valor: parseFloat(dadosMovimentacao.valor)
        }
        const resposta = await fetch(`http://localhost:3000/movimentacoes/alterarMovimentacao/${id}`,{
            method: 'PUT',
            headers:{
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(carregar)
        })
        return await resposta.json();
    }catch(erro){
        console.log('Erro ao atualizar dados na API', erro)
        throw erro;
    }
}


const fetchMovimentacoes = async () =>{
    try {
                const usuarioString = localStorage.getItem('usuario');
        if (!usuarioString) {
            console.log('Usuario não encontrado no localStorage');
            return [];
        }

        const usuario = JSON.parse(usuarioString);
        const usuarioId = usuario.id;
        const resposta = await fetch(`http://localhost:3000/movimentacoes/selecionarPorId/${usuarioId}`)
        const dados = await resposta.json();
        return dados;
    } catch (erro) {
        console.log('Erro ao buscar movimentaçãoes', erro)
        throw erro;
    }
}

export default function RelatorioMovimentacoes(){
    const [showEditModal, setShowEditModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState(null);
    const [movimentacoes, setMovimentacoes] = useState([]);
    const [movimentacaoEmEdicao, setMovimentacaoEmEdicao ] = useState(null)
    const [formDados, setFormDados] = useState({
        id: '',
        data_movimentacao: '',
        descricao: '',
        valor: '',
        tipo: 'entrada',
        id_usuario: '',
        id_tipo_pagamento: ''
    });
    const [isUpdating, setIsUpdating] = useState(false);
    const [editErro, setEditErro] = useState(null);

    useEffect(() => {
        const carregarMovimentacoes = async() =>{
            try {
                setLoading(true)
                setErro(null)
                const dados = await fetchMovimentacoes();
                setMovimentacoes(dados)
            } catch (erro) {
                console.log('Não foi possível carregar as movimentações', erro)
                setErro('Não foi possível carregar as movimentações: ' + erro)
            }finally{
                setLoading(false);
            }
        }
        carregarMovimentacoes();
    }, [])
    
    const handleInputChange = (e) =>{
        const {name, value} = e.target;
        setFormDados(prev => ({...prev, [name]: value}))
    }
    
    const executaEditar = (movimentacao) => {
        setMovimentacaoEmEdicao(movimentacao)
        const formatData = movimentacao.data_movimentacao ? new Date(movimentacao.data_movimentacao).toISOString().split('T')[0] : '';
        setFormDados({
            id: movimentacao.id,
            data_movimentacao: formatData,
            descricao: movimentacao.descricao,
            valor: movimentacao.valor.toString(),
            tipo: movimentacao.tipo,
            id_usuario: movimentacao.id_usuario,
            id_tipo_pagamento: movimentacao.id_tipo_pagamento
        });
        setEditErro(null);
        setShowEditModal(true);
    }

    const handleSalvarEdicao = async(e) => {
        e.preventDefault();
        if(!movimentacaoEmEdicao) return;
        setIsUpdating(true);
        setEditErro(null);

        try {
            const carregar = {
                descricao: formDados.descricao,
                valor: parseFloat(formDados.valor),
                tipo: formDados.tipo,
                data_movimentacao: formDados.data_movimentacao,
                id_usuario: formDados.id_usuario,
                id_tipo_pagamento: formDados.id_tipo_pagamento
            }

            const movimentacaoAtualizada = await atualizarMovimentacaoApi(movimentacaoEmEdicao.id, carregar);

            setMovimentacoes(prevMovimentacoes => prevMovimentacoes.map(mov => 
                mov.id === movimentacaoAtualizada.id ? movimentacaoAtualizada : mov
            ))
            setShowEditModal(false);
            setMovimentacaoEmEdicao(null);
            window.location.reload(); // Reload na página
        } catch (erro) {
            console.log('Erro ao salvar edição', erro)
            setEditErro('Falha ao salvar edição' + erro)
        }finally{
            setIsUpdating(false)
        }
    }

    const handleCancelarEdicao = () => {
        setShowEditModal(false);
        setMovimentacaoEmEdicao(null);
        setEditErro(null);
    }

    const executaExcluir = async (idMovimentacao) => {
        if(window.confirm(`Tem certeza que deseja excluir a movimentação ID ${idMovimentacao}?`)){
            try {
                const resposta = await fetch(`http://localhost:3000/movimentacoes/deletarMovimentacao/${idMovimentacao}`, {
                    method: 'DELETE'
                });
                setMovimentacoes(movimentacoes.filter(mov => mov.id !== idMovimentacao))
                alert(`Movimentação ID ${idMovimentacao} excluída com sucesso!`)
            } catch (error) {
                console.error(`Erro ao excluir a movimentação ID ${idMovimentacao}`, erro)
                alert(`Falha ao excluir movimentação: ${erro.message}`)
            }
        }
    }

    if(loading){
        return(
            <div className="container mt-4 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Carregando...</span>
                </div>
                <p>Carregando Movimentações...</p>
            </div>
        )
    }

    if(erro){
        return(
            <div className="container mt-4 text-center">
                <div className="alert alert-danger" role="alert">
                    {erro}
                </div>
            </div>
        )
    }

    if(movimentacoes.length === 0 && !loading){
        return(
            <div className="container mt-4">
                <div className="alert alert-info" role="alert">
                    Nenhuma Movimentação encontrada
                </div>
            </div>
        )
    }

    return(
        <Div>
<DivTopo>
    <DivSair>
        <A href="/dashboard">← Voltar</A>
        </DivSair>
    <TituloRelatorio>Relatório de Movimentações</TituloRelatorio>
</DivTopo>

            
            <div className="table-responsive">
                <table className="table table-striped table-hover table-bordered">
                    <thead className="table-dark">
                        <tr>
                            <th>Data</th>
                            <th>Descrição</th>
                            <th className="text-end">Valor R$</th>
                            <th>Tipo</th>
                            <th>Usuário</th>
                            <th>Tipo Pagamento</th>
                            <th className="text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            movimentacoes.map((mov) => {
                                const dataFormatada = new Date(mov.data_movimentacao).toLocaleDateString('pt-BR', {timeZone: 'UTC'});
                                return(
                                    <tr key={mov.id} className={mov.tipo === 'saida' ? ' table-danger-subtle ' : ' table-success-subtle '}>
                                        <td>{dataFormatada !== 'Invalid Date' ? dataFormatada : 'Data Inválida'}</td>
                                        <td>{mov.descricao}</td>
                                        <td className={`text-end fw-bold ${mov.tipo === 'saida' ? 'text-danger' : 'text-success'}`}>
                                            {mov.tipo === 'saida' ? ' - ' : ' + '} {Number(mov.valor).toLocaleString('pt-BR', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                                        </td>
                                        <td>
                                            <span className={`badge ${mov.tipo === 'saida' ? 'bg-warning text-dark' : 'bg-success'}`}>
                                                {mov.tipo.charAt(0).toUpperCase() + mov.tipo.slice(1)}
                                            </span>
                                        </td>
                                        <td>{mov.nome}</td>
                                        <td>{mov.nome_tipo_pagamento}</td>
                                        <td className="text-center">
                                            <button title="Editar" className="btn btn-sm btn-outline-primary me-2" onClick={() => executaEditar(mov)}>
                                                <i className="bi bi-pencil-square"></i>
                                            </button>
                                            <button title="Excluir" className="btn btn-sm btn-outline-danger me-2" onClick={() => executaExcluir(mov.id)}>
                                                <i className="bi bi-trash3"></i>
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })
                            
                        }
                    </tbody>
                </table>
            </div>
            {
                showEditModal && movimentacaoEmEdicao &&(
                    <div className="modal fade show" tabIndex="-1" style={{display: 'block', backgroundColor: 'rgba(0,0,0,0.5'}} role="dialog">
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <form onSubmit={handleSalvarEdicao}>
                                    <div className="modal-header">
                                        <h5 className="modal-title">Editar Movimentação (ID: {movimentacaoEmEdicao.id})</h5>
                                        <button type="button" className="btn-close" onClick={handleCancelarEdicao} aria-label="Close"></button>
                                    </div>
                                    <div className="modal-body">
                                        {editErro && <div className="alert alert-danger">{editErro}</div>}
                                        <div className="mb-3">
                                            <label htmlFor="descricao" className="form-label">Descrição</label>
                                            <input type="text" className="form-control" id="descricao" name="descricao" value={formDados.descricao} onChange={handleInputChange} required/>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="valor" className="form-label">Valor (R$)</label>
                                            <input type="number" className="form-control" id="valor" name="valor" value={formDados.valor} onChange={handleInputChange} required/>
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="tipo" className="form-label">Tipo</label>
                                                <select className="form-select" id="tipo" name="tipo" value={formDados.tipo} onChange={handleInputChange}>
                                                    <option value="entrada">Entrada</option>
                                                    <option value="saida">Saída</option>
                                                </select>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" onClick={handleCancelarEdicao} disabled={isUpdating}>Cancelar</button>
                                        <button type="submit" className="btn btn-primary" disabled={isUpdating}>{isUpdating ? (
                                            <>
                                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>Salvando...</>
                                            ) : (
                                                'Salvar Alterações')}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )
            }
        </Div>
    );
};