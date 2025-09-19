import React, { useEffect, useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function ViaCerta(){
    const [dados, setDados] = useState([]);

    useEffect(() => {
        const fetchDados = async () => {
            try{
                const resposta = await axios.get('https://viacep.com.br/ws/16800000/json/');
                setDados([resposta.data])
            }catch(erro){
                console.log('Erro ao buscar os dados', erro);
            }
        }

        fetchDados();

        // const intervalo = setInterval(fetchDados, 6000); //atualiza a cada 6 segundos

        // return () => clearInterval(intervalo); //limpa o intervalo quando o componente é desmontado



    }, [])
    return(
        <>
            <div className="container">
                <h1>ViaCERTA</h1>
                <ol className="list-group list-group-numbered">
                    <div className="fw-bold">
                    <li>Região:</li>
                    {dados.map((cep, index) => (
                        <li key={index}>
                            <p>{cep.regiao}</p>
                        </li>
                    ))}
                    </div>
                </ol>
            </div>
        </>
    );
};