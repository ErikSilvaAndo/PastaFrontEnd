import React from "react";
import styled from "styled-components";
import Logo from '../../imagem/dino.jpg'
import { Link } from "react-router-dom";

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

const Body = styled.div`
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
`;

const Imagem = styled.img`
    width: 20%;
    height: 20%;
    border-radius: 5px;
    border: 2px solid #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
`;

const Mensagem = styled.p`
    font-size: 2rem;
    color: #333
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

export default function BoasVindas(){
    return(
        <Body>
            <Container>
                <Imagem src={Logo} alt="Foto do Big"></Imagem>
                <Mensagem>Seja bem-vindo ao Big Neck's world.</Mensagem>
                <Link to="/" className="botao">Voltar</Link>
            </Container>
        </Body>
    )
}