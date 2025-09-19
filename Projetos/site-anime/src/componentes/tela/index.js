import React from "react";
import styled from "styled-components";
import black from "../../imagem/blackclover.jpg"
import dan from "../../imagem/filters_quality(95)format(webp).webp"
import { Link } from "react-router-dom";

const Imagem = styled.img`
    width: 150px;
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
    padding: 20px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
    width: 100%;
    height: 100%;
    color: white;
    background-color: orange;
`;

const Nav = styled.a`
    display: flex;
    text-align: center;
    flex-direction: row;
    justify-content: center;
    justify-items: row;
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
`;

function Animes(){
    return(
        <>
            <Azul>SHILA'S NIMES</Azul>
            <Laranja>
                <Quadro>
                <Imagem src={black}></Imagem>
                <Nav href="https://www.youtube.com/watch?v=OdDD0GG7zjI&list=PLbblK7qMBnI8k_b3jDs8fmwYY51QIYezz" target="_blank">Assistir</Nav>
                <Imagem src={dan}></Imagem>
                <Nav href="https://www.youtube.com/watch?v=https://www.youtube.com/watch?v=5v-pr-sTdeg&list=PLplr3b88T2OScXOn0QWUUaCyKlCVM4nJH&index=2&list=PLbblK7qMBnI8k_b3jDs8fmwYY51QIYezz" target="_blank">Assistir</Nav>
                </Quadro>
            </Laranja>
        </>
    );
};

export default Animes