import React, { useContext } from "react";
import styled from "styled-components";
import { ContextoImagem } from "../../useEffectcontexto/ContextoImagem";
import ItemImagem from "../useEffectItemImagem";

const Container = styled.div`
    display: flex;
    flex-wrap: warp;
    justify-content: center;
    padding: 20px;
`;

function ListaImagem(){
    const { imagens } = useContext(ContextoImagem); 

    return(
            <Container>
                {imagens.map((imagem) => (
                    <ItemImagem key={imagem.id} imagem={imagem}/>
                ))}
            </Container>
    )
}

export default ListaImagem