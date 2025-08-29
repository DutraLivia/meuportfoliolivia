import styles from './Card.module.css';
import { FaHtml5, FaCss3Alt, FaJsSquare,FaReact } from "react-icons/fa";
import { IoArrowForwardCircle } from "react-icons/io5";
import { Link } from 'react-router-dom';


function Card({titulo, descricao, url}) {
    return(
        <section className={styles.card}>
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <div className={styles.card_footer}>
                <div className={styles.card_icones}>
                <FaHtml5 />
                <FaCss3Alt />
                <FaJsSquare />
                <FaReact />
                </div>
                <Link to = {url} className={styles.card_botao}>
                <IoArrowForwardCircle />
                </Link>
            </div>
        </section>
    )
}

export default Card 