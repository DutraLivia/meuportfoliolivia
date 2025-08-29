import styles from './Contato.module.css';
import { FaSquarePhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaInstagramSquare, FaGithub } from "react-icons/fa";

function Contato() {
    return (
        <div className={styles.home}>
            <div className={styles.apresentacao}>
                <h1 className={styles.titulo}>CONTATO</h1>
                <div className={styles.lista}>
                    <div className={styles.item}>
                        <FaSquarePhone className={styles.icone}/>
                        <span>(14) 99616-8792</span>
                    </div>
                    <div className={styles.item}>
                        <MdEmail className={styles.icone}/>
                        <span>liviadutra798@gmail.com</span>
                    </div>
                    <div className={styles.item}>
                        <FaInstagramSquare className={styles.icone}/>
                        <span>@lbdutra3</span>
                    </div>
                    <div className={styles.item}>
                        <FaGithub className={styles.icone}/>
                        <span>/DutraLivia</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contato;