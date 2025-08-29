import styles from './Projetos.module.css'
import Card from "../../componentes/Card"
import { useEffect, useState } from 'react'
 
function Projetos() {
    const [repositorios, setRepositorios] = useState([])
 
    useEffect(() => {
    const buscaRepositorio = async () => {
        const resposta = (await  fetch ('https://api.github.com/users/DutraLivia/repos'));
        const dados = await resposta.json();
        setRepositorios(dados);
 
    }
    buscaRepositorio()
}, [])
console.log(repositorios);
 
    return(
        <section className={styles.projeto}>
            <h1>PROJETOS</h1>

                {
                    repositorios.length > 0 ? (
                        <section className={styles.lista}>
                            {
                                repositorios.map((repos) =>(
                                    <Card 
                                        key={repos.id}
                                        titulo={repos.name}
                                        descricao={repos.description}
                                        url={repos.html_url}
                                        />
                                ))
                            }
                        </section>  
                    ) : (
                        <p>Carregando repositorios...</p>
                    )
                }
            </section>
    )
}
 
export default Projetos
 