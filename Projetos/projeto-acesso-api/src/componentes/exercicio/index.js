import React, { useEffect, useState } from "react";
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Gatos(){
    const [dados, setDados] = useState([]);

    useEffect(() => {
        const fetchDados = async () => {
            try{
                const resposta = await axios.get('https://api.thecatapi.com/v1/images/search?limit=1');
                setDados(resposta.data)
                console.log(resposta);
                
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
                <h1>Gatos</h1>
                <ol>
                {dados.map((gato, index) => (
                        <li key={index}>
                            <img src={gato.url} alt="Gato 1"></img>
                        </li>
                    ))}
                </ol>
            </div>
        </>
    );
};


                    {/* {dados.map((gato, index) => (
    <div className="col-md-4" key={index}>
        <div className="card mb-4 shadow-sm">
            <img src={gato.url} className="card-img-top" alt={`Gato ${index + 1}`} />
            <div className="card-body">
                <p className="card-text">Gato {index + 1}</p>
            </div>
        </div>
     </div>
))} */}