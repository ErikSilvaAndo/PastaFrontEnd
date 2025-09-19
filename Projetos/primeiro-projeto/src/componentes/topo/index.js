import React from 'react';
import imagem from '../../imagem/dino.jpg';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const Container = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    justify-items: column;
    align-items: center;
    padding: 20px;
    border-radius: 5px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    width: 400px
`;

const Imagem = styled.img`
    width: 20%;
    height: 20%;
    border-radius: 5px;
    border: 2px solid #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
`;

    const CampoTexto = styled.input`
        boder: 1px solid #000;
        width: 50%;
        height: 50%;
        margin: 5px;
        flex: 4;
        background-color: blue;
        color: white;
    `;

const Texto = styled.text`
    font-size: 1em;
`;

const Titulo = styled.h1`
    font-size: 2em;
`;

const Body = styled.div`
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
`;

const Nav = styled.a`   
    background-color: blue;
    width: 50%;
    height: 40px;
    border: 1px solid #000;
    border-radius: 5px;
    text-align: center;
    display: flex;
    justify-content: center;
    margin-top: 10px;
    color: white;
    text-decoration: none;
`;

function Topo(){
    return(
        <Body>
            <Container>
           <Imagem src={imagem} alt='BigNeck'></Imagem> 
            <Titulo>Big Neck's System</Titulo>
            <div>
            <Texto>Nome:</Texto>
            <CampoTexto type='text' id='nome' placeholder='Digite seu nome'></CampoTexto>
            </div>
            <div>
            <Texto>Endereço:</Texto>
            <CampoTexto type='text' id='endereco' placeholder='Digite seu endereço'></CampoTexto>
            </div>
            <div>
            <Texto>Telefone:</Texto>
            <CampoTexto type='tel' id='telefone' placeholder='Digite seu telefone'></CampoTexto>
            </div>
            <div>
            <Texto>Email:</Texto>
            <CampoTexto type='email' id='email' placeholder='Digite seu email'></CampoTexto>
            </div>
            <div>
            <Texto>RA:</Texto>
            <CampoTexto type='text' id='RA' placeholder='Digite seu RA'></CampoTexto>
            </div>
            <div>
            <Texto>Nick da Steam:</Texto>
            <CampoTexto type='text' id='steam' placeholder='Digite seu nick'></CampoTexto>
            </div>
            <Nav href="/success" className='botao'>Cadastrar</Nav>
        </Container>
        </Body>
        
    );
};

export default Topo;