import styles from './Home.module.css';
import foto from '../../assets/fotoli.png';

function Home() {
  return(
    <img className={styles.minhaFoto} src={foto} alt='Foto'/>
  )
}

export default Home;