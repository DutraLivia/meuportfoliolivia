import styles from './SobreMim.module.css';
import minhaFoto from '../../assets/port.png'; 

function SobreMim() {
    return (
        <div className={styles.home}>
            <div className={styles.apresentacao}>
                <div className={styles.texto}>
                <h1 className={styles.titulo}>SOBRE MIM</h1>
                    <h1 className={styles.tit}>Olá!!</h1>
                    <p className={styles.paragrafo}>
                    Atualmente estou cursando Programação no SENAI, onde estou desenvolvendo minhas habilidades em lógica de programação,
                     front-end e back-end. Tenho interesse em aprender novas tecnologias. 
                     Estou sempre buscando evoluir e ganhar experiência.
                    </p>
                </div>

                <img src={minhaFoto} alt="Minha foto" className={styles.imagem} />
            </div>
        </div>
    )
}

export default SobreMim;