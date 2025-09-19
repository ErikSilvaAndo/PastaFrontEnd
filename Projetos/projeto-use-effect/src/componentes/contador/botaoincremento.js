import React from "react";
import styled from "styled-components";
import { useState, useEffect } from "react";

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center; 
    border: none;
    box-shadow: 1px 1px 10px #ccc;
    margin-top: 25px;
    margin-left: 100px;
    margin-right: 100px;
`;

const Tudo = styled.div`
`;

const Titulo = styled.h1`
    font-size: 24px;
    color: #333;
    margin-bottom: 20px;
`;

const CampoTexto = styled.input`
    width: 15%;
    padding: 15px;
    margin-bottom: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
`;

const Botao = styled.button`
    padding: 10px;
    width: 16%;
    margin-bottom: 10px;
    border: none;
    boder-radius: 5px;
    background-color: #007bff;
    color: #fff;
    cursor: pointer;

    &:hover{
        backgound-color: #0056b3;
    }
`;

const Paragrafo = styled.p`
    font-family: Arial, sans-serif;
    font-size: 16px;
    color: white;
    background-color: #007bff;
    text-align: center;
    border: none;
    border-radius: 5px;
    padding: 10px;
    width: 16%;
    margin-bottom: 10px;
`;
// •Criar um componente React que permita ao usuário incrementar  decrementar um contador usando botões.
function Topo(){
    
    const [count, setCount] = useState(0);
    const [input, setInput] = useState('');
    const [result, setResult] = useState('');

    const salvar = (e) => {
        setResult(input);
    }

    const atualizaInput = (e) => {
        setInput(e.target.value);
    }

    return(
        <>
        <Container>
            <Titulo>Botão incremento e decremento</Titulo>
            <h1>{count}</h1>
            <Botao onClick={() => setCount(count + 1)}>Incremento</Botao>
            <Botao onClick={() => setCount(count - 1)}>Decremento</Botao>
        </Container>
        <Container>
        <Titulo>Digite um texto</Titulo>
            <CampoTexto type="text" value={input} onChange={atualizaInput}></CampoTexto>
            <Botao onClick={salvar}>Salvar</Botao>
            <Paragrafo>{result}</Paragrafo>
        </Container>
        </>

    )
}

export default Topo