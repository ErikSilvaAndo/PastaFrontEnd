import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";

const Div = styled.div`
    background: linear-gradient(to right, #131D47,rgb(46, 55, 95), #131D47);
    color: #ffffff;
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
`;

const DivLink = styled.div`
    display: flex;
    align-items: center;
    margin-right: 50px;
    gap: 10px;
    color: #fff;
    margin-bottom: 20px;
`;

const A = styled.a`
    text-decoration: none;
    color: #fff;
    font-size: 25px;
    transition: 0.3s;
    &:hover {
    transform: scale(1.1);
}
    font-weight: bold;
`;

const DivTudo = styled.div`
    padding: 30px 25px;
    width: 350px;
    border: 1px solid #fff;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(255, 255, 255, 0.2);
    background-color: rgba(255, 255, 255, 0.05);
`;

const BotaoSalvar = styled.button`
    background-color: #131D47;
    color: white;
    font-weight: bold;
    font-size: 18px;
    padding: 12px;
    border: none;
    border-radius: 8px;
    width: 100%;
    margin-top: 15px;
    transition: 0.3s ease-in-out;

&:hover {
    background-color:rgb(13, 23, 65);
    transform: scale(1.02);
}

&:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
}
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: #f5f5f5;
  color: #000;
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border-radius: 6px;
  border: 1px solid #ccc;
  background: #f5f5f5;
  color: #000;
`;

const Label = styled.label`
  font-weight: bold;
  margin-bottom: 5px;
  display: block;
  color: #fff;
`;

const SairContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
`;

export default function AdicionarMovimentacao(){
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState('');
    const [tipo, setTipo] = useState('');
    const [id_usuario, setIdUsuario] = useState('');
    const [usuarios, setUsuarios] = useState([]);
    const [id_tipo_pagamento, setId_tipo_pagamento] = useState('');
    const [tipoPagamentos, setTipoPagamentos] = useState([]);
    const [erro, setErro] = useState([]);
    const [loading, setLoading] = useState(false);

    const [data_movimentacao, setDataMovimentacao] = useState(new Date().toISOString().split('T')[0]);
    const [adicionarComSucesso, setAdicionarComSucesso] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUsuarios = async () => {
            try{
                const resposta = await fetch('http://localhost:3000/usuarios/selecionarTodosOsUsuarios');
                if(!resposta.ok){
                    throw new Error("Falha ao buscar usuários")
                }
                const dados = await resposta.json();
                setUsuarios(dados); 
            }catch(error){
                console.log('Erro ao buscar usuários', erro);
                setErro('Erro ao buscar usuários' + erro);
            }
        }
        fetchUsuarios();
    }, []);

        useEffect(() => {
        const fetchPagamentos = async () => {
            try{
                const resposta = await fetch('http://localhost:3000/pagamentos/selecionarTodosTiposPagamentos');
                if(!resposta.ok){
                    throw new Error("Falha ao buscar tipo de pagamentos")
                }
                const dados = await resposta.json();
                setTipoPagamentos(dados); 
            }catch(error){
                console.log('Erro ao buscar tipo de pagamentos', erro);
                setErro('Erro ao buscar pagamentos' + erro);
            }
        }
        fetchPagamentos();
    }, []);

    const execSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setErro('');
        setAdicionarComSucesso(false)
        try{
            const resposta = await fetch('http://localhost:3000/movimentacoes/adicionar', {
                method: 'POST',
                headers:{
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ descricao, valor, tipo, data_movimentacao, id_usuario, id_tipo_pagamento})
            });
            console.log(resposta.toISOString);
            const dados = await resposta.json();
            if(resposta.ok){
                setAdicionarComSucesso(true);
                setTimeout(() => {
                    setAdicionarComSucesso(false);
                    navigate('/dashboard')
                }, 500)
            }else{
                setErro(dados.message || 'Erro ao fazer o cadastro.')
            }
        }catch(erro){
            console.log('Falha ao conectar a API', erro)
            setErro('Erro ao conectar a API' + erro)
        }finally{
            setLoading(false);
        }
    }

    return(
            <Div>
                <div>
                    <div>
                        <div className="car shadow-sm">
                            <div>
                                <SairContainer>
                                    <A href="/dashboard">← Voltar</A>
                                </SairContainer>
                {adicionarComSucesso && (
                    <div className="alert alert-success w-100" role="alert">
                        Login bem-sucedido!
                    </div>
                )}
                                <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Adicionar nova movimentação</h2>
                                <DivTudo>


                                <form onSubmit={execSubmit}>
                                    <div>
                                        <Label className="form-label" htmlFor="descricao">Descrição</Label>
                                        <Input type="text" className="form-control" id="descricao" onChange={(e) => setDescricao(e.target.value)} required/>
                                    </div>

                                    <div>
                                        <Label className="form-label" htmlFor="valor">Valor</Label>
                                        <Input type="number" step='0.01' className="form-control" id="valor" onChange={(e) => setValor(e.target.value)} placeholder="Exe: 150,00" required/>
                                    </div>

                                    <div>
                                        <Label className="form-label" htmlFor="tipo">Tipo movimentação</Label>
                                        <Select className="form-select" id="tipo" onChange={(e) => setTipo(e.target.value)} required>
                                            <option value="Selecione">Selecione o Tipo</option>
                                            <option value="entrada">Entrada</option>
                                            <option value="saida">Saída</option>
                                        </Select>
                                    </div>

                                    <div>
                                        <Label htmlFor="dataMovimentacao" className="form-label">Data da Movimentação</Label>
                                        <Input
                                            type="date"
                                            className="form-control"
                                            id="dataMovimentacao"
                                            value={data_movimentacao}
                                            onChange={(e) => setDataMovimentacao(e.target.value)}
                                            required
                                        />
                                    </div>      

                                    <div>
                                        <Label className="form-label" htmlFor="id_usuario">Usuário</Label>
                                        <Select className="form-select" id="tipo" onChange={(e) => setIdUsuario(e.target.value)} value={id_usuario} required>
                                            <option value="Selecione">Selecione o Usuário</option>
                                            {usuarios.map(usuario => (
                                                <option value={usuario.id} key={usuario.id}>{usuario.nome}</option>

                                            ))}
                                        </Select>
                                    </div>

                            <div>
                                <Label htmlFor="id_tipo_pagamento" className="form-label">Tipo de Pagamento</Label> {/* Corrigido */}
                                    <Select
                                        className="form-select"
                                        id="id_tipo_pagamento" // Corrigido
                                        value={id_tipo_pagamento}
                                        onChange={(e) => setId_tipo_pagamento(e.target.value)}
                                        required
                                    >
                                        <option value="">
                                            Selecione o tipo de Pagamento
                                        </option>
                                        {/* Verifica se tipoPagamentos é um array antes de mapear */}
                                        {Array.isArray(tipoPagamentos) && tipoPagamentos.map(tipo => (
                                        <option key={tipo.id_tipo_pagamento} value={tipo.id_tipo_pagamento}>
                                            {tipo.nome_tipo_pagamento}
                                        </option>))}
                                    </Select>
                            </div>

                            {erro && <div className="aler alert-danger">{erro}</div>}
                                <BotaoSalvar type="submit" disabled={loading}>
                                    {loading ? "Cadastrando..." : "Salvar"}
                                </BotaoSalvar>

                                </form>
                            </DivTudo>
                        </div>
                    </div>
                </div>
            </div>
        </Div>
    );
};