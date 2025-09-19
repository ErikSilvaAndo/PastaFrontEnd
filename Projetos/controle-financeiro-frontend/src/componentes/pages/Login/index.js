import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";

const Container = styled.div`
    background: linear-gradient(to right, #131D47, rgb(46, 55, 95), #131D47);
    height: 100vh;
    width: 100vw;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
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

const TituloLogin = styled.h2`
    color: #fff;
    font-weight: bold;
    margin-bottom: 20px;
`;

const Label = styled.label`
    color: white;
    font-weight: bold;
    display: block;
    margin-bottom: 5px;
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

const A = styled.a`
    text-decoration: none;
    color: #fff;
    font-size: 15px;
    font-weight: bold;
    transition: 0.3s;
    display: inline-block;
    margin-top: 10px;

    &:hover {
        transform: scale(1.1);
    }
`;

export default function Login() {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [loginSucesso, setLoginSucesso] = useState(false);

    const navigate = useNavigate();

    const executaSubmit = async (event) => {
        event.preventDefault();
        setLoading(true);
        setError('');
        setLoginSucesso(false);

        try {
            const resposta = await fetch('http://localhost:3000/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, senha }),
            });
            const data = await resposta.json();
            if (resposta.ok) {
                setLoginSucesso(true);
                setTimeout(() => {
                    setLoginSucesso(false);
                    localStorage.setItem('usuario', JSON.stringify(data.usuario));
                    navigate('/dashboard');
                }, 500);
            } else {
                setError(data.mesage || 'Erro ao fazer Login. Tente novamente');
            }
        } catch (erro) {
            console.error('Falha ao conectar a API', erro);
            setError('Não foi possível conectar ao servidor. Verifique sua conexão. ' + erro);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container>
            <Moldura>
                <TituloLogin>Login</TituloLogin>

                {loginSucesso && (
                    <div className="alert alert-success w-100" role="alert">
                        Login bem-sucedido!
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger w-100" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={executaSubmit} className="w-100">
                    <div className="mb-3">
                        <Label htmlFor="email">E-mail</Label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Digite seu email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <Label htmlFor="senha">Senha</Label>
                        <Input
                            type="password"
                            id="senha"
                            name="senha"
                            placeholder="Digite sua senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        className="btn btn-primary"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Entrando...' : 'Login'}
                    </button>
                    <br />
                    <A href="/registrar">Cadastrar</A>
                </form>
            </Moldura>
        </Container>
    );
}