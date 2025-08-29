import styles from './Menu.module.css';
 
function Menu() {
  return (
<header>
            <nav className={styles.navegacao}>
                <a href='#Home'>Home</a>
                <a href='#SobreMim'>Sobre Mim</a>
                <a href='#Habilidades'>Habilidades</a>
                <a href='#Projetos'>Projetos</a>
                <a href='#Contato'>Contato</a>
            </nav>
        </header>
 
  );
}
export default Menu;