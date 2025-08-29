import styles from './Habilidades.module.css';
import { FaJsSquare, FaGithub, FaFigma, FaNode, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { SiCanva } from "react-icons/si";

function Habilidades() {
    return (
        <div className={styles.fundo}>
            <h1 className={styles.titulo}>HABILIDADES</h1>
            <div className={styles.card_icones}>
                <FaJsSquare />
                <TbBrandCSharp />
                <FaGithub />
                <FaFigma />
                <FaNode />
                <FaHtml5 />
                <SiCanva />
                <FaCss3Alt />
            </div>
        </div>
    )
}

export default Habilidades;