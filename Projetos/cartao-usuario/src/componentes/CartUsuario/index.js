import React from "react";
import styled from "styled-components";

const Nome = styled.h2`
    font-size: 20px;
    text-align: center;
`;	

const P = styled.p`
    text-align: center;
`;

const Div = styled.div`
    border: 1px solid black;
    display: flex;
    flex-direction: column;
    padding: 5px;
    margin: 50px;
`;

// const Body = styled.body`
//     background-color: black
// `;

function Usuario(props){
    return(

     <Div>
        <Nome>{props.nome}</Nome>
        <P>Idade: {props.idade}</P>
        <P>Profissão: {props.profissao}</P>
    </Div>    
    )
}

export default Usuario;