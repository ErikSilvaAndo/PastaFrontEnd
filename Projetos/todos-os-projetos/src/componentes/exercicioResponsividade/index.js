import React from "react";
import styled from "styled-components";
import classic from "./img/ben10classic.jpg";
import reboot from "./img/ben10reboot.jpg"

const Container = styled.div`
    background-color: gray;
    font-family: Arial, sans-serif;
    color: black;
    font-size: 20px;
    text-align: center;
    padding: 20px;
    border-radius: 10px;
    margin: 50px;
    margin-left: 100px;
    margin-height: 100px;
`;

const Rodape = styled.footer`
        background-color: gray;
        text-align: center;
        height: 50px;
`;


const Titulo = styled.h1`
    font-size: 24px;
    color: black;
    text-align: center;
`;

const Imagem = styled.img`
    width: 300px;
    height: 300px;
    border-radius: 50%;
    text-align: center;

    @media(max-width: 768px){
        border-radius: 50%;
        width: 90%;
        height: 90%;

    }

    @media(min-width: 1024px){
        border-radius: 50%;
        width: 300px;
        height: 300px;
    }
`;

function ExercicioResponsividade() {
    return (
        <>
        <Container>
            <Imagem src={classic} alt="Imagem de picanha"></Imagem>
            <Titulo>Ben 10 clássico</Titulo>
            <p>Esse é bom</p>
        </Container>

        <Container>
            <Imagem src={reboot} alt="Coffe"></Imagem>
            <Titulo>Ben 10 reboot</Titulo>
            <p>Esse é ruim demais</p>
        </Container>

        <Rodape>© 2025 | SENAI | Direiros reservados</Rodape>
        </>

    );
}

export default ExercicioResponsividade;
