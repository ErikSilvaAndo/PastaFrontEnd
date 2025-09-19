import { useState, useEffect } from "react";
import {Doughnut} from 'react-chartjs-2'

import {
    Chart as chartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    Title,
    Tooltip,
    Legend,
    plugins
} from 'chart.js'
import { data } from "react-router-dom";

chartJS.register(CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend);

export default function GraficoExercicio({id}){
    const [charData, setChartData] = useState({datasets:[]});
    const [isLoading, setIsLoading] = useState(true);
    const [erro, setErro] = useState(null);

    useEffect(() =>{
        const fetchData = async () =>{
            setIsLoading(true);
            setErro(null);
            try {
                const resposta = await fetch(`http://localhost:3000/movimentacoes/getDadosGraficoTipoMovimentacao/${id}`)
                if(!resposta.ok){
                    throw new Error(`HTTP erro! status: ${resposta.status}`)
                }
                const dados = await resposta.json();

                if(!dados.labels || dados.labels.lenght === 0){
                    setChartData({
                        labels: ['Nenhuma despesa encontrada!'],
                        datasets: [{
                            data: [1],
                            backgroundColor: ['#E0E0E0'],
                            borderColor: ['#BDBDBD'],
                            borderWidth: 1
                        }]
                    })
                }else{
                    setChartData(dados);
                }
            } catch (erro) {
                setErro('Não foi possível carregar os dados!', erro);
                console.log('Não foi possível carregar os dados!', erro)
            }finally{
                setIsLoading(false);
            }
        }
        fetchData();
    }, [])

    const options = {
        responsive: true,
        plugins:{
            legend:{
                position: 'top'
            },
            title:{
                display: true,
                text: 'Gráfico de Despesas por tipo de pagamento',
                font: {size:16}
            }
        }
    }
    if(isLoading){
        return <div>Carregando gráfico...</div>
    }

    if(erro){
        return <div style={{color: 'red'}}>{erro}</div>
    }
    return(
        <div style={{width:'320px', height: '320px'}}>
            <Doughnut data={charData} options={options} />
        </div>
    );
}