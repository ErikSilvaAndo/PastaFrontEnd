import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import Logo from '../../imagens/logo.png'

const DIv = styled.div`
    background: linear-gradient(to right, #131D47, rgb(46, 55, 95), #131D47);
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    
`;

const Input = styled.input`
    border-radius: 10px;
    border: 1px solid #000000;
    width: 100%;
    max-width: 500px;
    padding: 10px;
    margin-bottom: 15px;
    text-align: center;
`;

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const DivLink = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
    color: #fff;
    margin-bottom: 20px;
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

const TituloCadastro = styled.h2`
    color: #fff;
    font-weight: bold;
    margin: 0;
`;

const Moldura = styled.div`
    padding: 30px;
    width: 700px;
    border: 1px solid #fff;
    border-radius: 10px;
    box-shadow: 0 5px 15px rgba(255, 255, 255, 0.3);
    background: rgb(121, 136, 194);
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const Label = styled.label`
    color: white;
    font-weight: bold;
    display: block;
    margin-bottom: 5px;
`;

const Button = styled.button`
    width: 100%;
    margin-top: 10px;
`;

const DivSair = styled.div`
  position: absolute;
  top: 20px;
  left: 20px;
`;

export default function Registrar(){
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confSenha, setConfSenha] = useState('');
    const [erro, setErro] = useState('');
    const [loading, setLoading] = useState('');
    const [cadastroSucesso, setCadastroSucesso] = useState(false)

    const navigate = useNavigate();

    const execSubmit = async(event) =>{
        if(senha === confSenha){
            event.preventDefault();
            setLoading(true)
            setErro('');
            setCadastroSucesso(false)
            

            try{
                const resposta = await fetch('http://localhost:3000/usuarios/registrar', {
                    method: 'POST',
                    headers:{
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({nome, email, senha}),
                });
                console.log(resposta.toString);
                const dados = await resposta.json();

                if(resposta.ok){
                setCadastroSucesso(true);
                setTimeout(() => {
                    setCadastroSucesso(false);
                    navigate('/');
                }, 500);
                }else{
                    setErro(dados.message || 'Erro ao fazer o cadastro. Tente novamente')
                }
            }catch(e){
                console.log('Falha ao conectar a API' , erro);
                setErro('Não foi possível conectar ao servidor');
            }finally{
                setLoading(false);
            }
        }else{
            event.preventDefault();
            alert("As senhas não são iguais. Tente novamente!");
            setSenha('');
            setConfSenha('');
        }
    }


    return(
    <DIv>
    <Container>
    <DivLink>
    <DivSair>
        <A href="/">← Voltar</A>
    </DivSair>
        
    </DivLink>
    {cadastroSucesso && (
                    <div className="alert alert-success w-100" role="alert">
                        Login bem-sucedido!
                    </div>
                )}

    <Moldura>
            <TituloCadastro>Cadastro</TituloCadastro>   
    <form onSubmit={execSubmit}>
        <div className="mb-3">
        <Label htmlFor="nome" className="form-label">Nome</Label>
        <Input
            type="text"
            className="form-control"
            id="nome"
            name="nome"
            placeholder="Digite seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
        />
        </div>
        <div className="mb-3">
        <Label htmlFor="email" className="form-label">E-mail</Label>
        <Input
            type="text"
            className="form-control"
            id="email"
            name="email"
            placeholder="Digite seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
        />
        </div>
        <div className="mb-3">
        <Label htmlFor="senha" className="form-label">Senha</Label>
        <Input
            type="password"
            className="form-control"
            id="senha"
            name="senha"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            />
        </div>
        <div className="mb-3">
            <Label htmlFor="senha2" className="form-label">Confirmar senha</Label>
            <Input
            type="password"
            className="form-control"
            id="senha2"
            name="senha2"
            placeholder="Digite sua senha novamente"
            value={confSenha}
            onChange={(e) => setConfSenha(e.target.value)}
            required
        />
        </div>
        {erro && <div className="alert alert-danger" role="alert">{erro}</div>}
        <Button className="btn btn-primary" type="submit">
        {loading ? 'Cadastrando...' : 'Cadastrar'}
        </Button>
            </form>
        </Moldura>
    </Container>
</DIv>
    )
}