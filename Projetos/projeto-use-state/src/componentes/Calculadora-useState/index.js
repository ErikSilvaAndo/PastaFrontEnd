import styled from "styled-components";
import React from "react";
import { useState } from "react";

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



export default function UseState() {
    const [input, setInput] = useState(''); // Para voce copiar algo mais fácil use "Alt + Shift + Seta para baixo"
    const [input2, setInput2] = useState('');
    const [resultado, setResult] = useState(null);

    const atualizaInput = (e) => {
        setInput(e.target.value);
    }

    const atualizaInput2 = (e) => {
        setInput2(e.target.value);
    }

    const soma = () => { //arrow function
        setResult(parseInt(input) + parseInt(input2));
    }

    const subtracao = () => {
        setResult(parseInt(input) - parseInt(input2))
    }

    const multiplicacao = () => {
        setResult(parseInt(input) * parseInt(input2))
    }

    const divisao = () => {
        setResult(parseInt(input) / parseInt(input2))
    }

    const potenciacao = () => {
        setResult(parseInt(input) ** parseInt(input2))
    }

    const radiciacao = () => {
        setResult(Math.sqrt(input))
    }

    const calculaResultado = () => {
        try{
            setResult(eval(input));
        }catch(erro){
            setResult('Erro ao realizar o calculo')
        }
    }

    const limpaInput = () => {
        setInput('');
        setInput2('');
        setResult('');
    }

    return(
        <>
        <Tudo>
        <Container>
                <Titulo>Calculadora</Titulo>
                <CampoTexto type="text" value={input} onChange={atualizaInput} onKeyPress={(e) => {if (!/[0-9]/.test(e.key)) {e.preventDefault();}}}></CampoTexto>
                <CampoTexto type="text" value={input2} onChange={atualizaInput2} onKeyPress={(e) => {if (!/[0-9]/.test(e.key)) {e.preventDefault();}}}></CampoTexto>
                <Botao onClick={input && input2 ? soma : null}>+</Botao>
                <Botao onClick={input && input2 ? subtracao : null}>-</Botao>
                <Botao onClick={input && input2 ? multiplicacao : null}>.</Botao>
                <Botao onClick={input && input2 ? divisao : null}>/</Botao>
                <Botao onClick={input && input2 ? potenciacao : null}>x²</Botao>
                <Botao onClick={input ? radiciacao : null}>√</Botao>
                <Botao onClick={limpaInput}>🗑️</Botao>

                <h2>Resultado: {resultado} </h2>
            </Container>
        </Tudo>
            
        </>
    )
}