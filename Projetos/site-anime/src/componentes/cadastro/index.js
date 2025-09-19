import React from "react";
import styled from "styled-components";
import anime from "../../imagem/fotodeanime.jpg"
import { Link } from "react-router-dom";

const Imagem = styled.img`
    width: 1500px;
    height: 300px;
    border-radius: 5px;
    border: 2px solid #fff;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
`;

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

const Azul = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    justify-items: column;
    align-items: center;
    padding: 20px;
    width: 100%;
    color: white;
    background-color: #408AC6;
`;

const Laranja = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    justify-items: column;
    align-items: center;
    padding: 20px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    width: 100%;
    color: white;
    background-color: orange;
`;

const CampoTexto = styled.input`
    boder: 1px solid #000;
    width: 25%;
    height: 25px;
    margin: 5px;
    color: black;
`;

const Nav = styled.a`
    display: block;
    text-align: center;
    background-color: blue;
    width: 150px;
    height: 50px;
    border: 1px solid #000;
    border-radius: 5px;
    margin-top: 10px;
    color: white;
    text-decoration: none;
`;

const Quadro = styled.div`
    text-align: center;
`;

function CadastroPessoa(){
    return(
        <>
        <Imagem src={anime} alt="Imagem de anime"></Imagem>
        <Azul>BEM-VINDO AO SHILA'S NIMES</Azul>
        <Azul>AQUI VOCÊ ENCONTRA ANIMES DE QUALIDADE</Azul>
        <Laranja><CampoTexto type="text" id="nome" placeholder="nome"></CampoTexto>
                <CampoTexto type="passoword" id="senha" placeholder="senha"></CampoTexto>
               <Nav href="/success" className="botao">ENTRAR</Nav>
        </Laranja>


        </>
    );
};

export default CadastroPessoa