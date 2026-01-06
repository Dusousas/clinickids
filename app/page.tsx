import About from "./components/About";
import Beneficios from "./components/Beneficios";
import Contact from "./components/Contact";
import Depoimentos from "./components/Depoimentos";
import Galeria from "./components/Galeria";
import Main from "./components/Main";
import MainCta from "./components/MainCta";
import Numbers from "./components/Numbers";
import Services from "./components/Services";


export default function Home() {
  return (
    <>
      <Main />
      <MainCta />
      <Services />
      <About />
      <Numbers />
      <Beneficios />
      <Galeria />
      <Depoimentos />
      <Contact />
    </>
  );
}
