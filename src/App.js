import Menu from "./componentes/Menu";
import Home from "./componentes/Home";
import SobreMim from "./componentes/SobreMim";
import Habilidades from "./componentes/Habilidades";
import Projetos from "componentes/Projetos";
import Contato from "componentes/Contato";
import Rodape from "componentes/Rodape";

function App() {
  return (
    <>
      <Menu />
      <section id="Home">
        <Home />
      </section>
      <section id="SobreMim">
        <SobreMim />
      </section>
      <section id="Habilidades">
        <Habilidades />
      </section>
      <section id="Projetos">
        <Projetos />
      </section>
      <section id="Contato">
        <Contato />
      </section>
      <Rodape />
    </>
  );
}

export default App;