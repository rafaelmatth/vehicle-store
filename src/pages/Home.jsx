import { Link } from "react-router-dom";
import styles from "../styles/Home.module.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className={styles.container}>
      {/* Navbar */}
      <Navbar />
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Encontre o carro <span>ideal</span> para você
          </h1>
          <p className={styles.heroText}>
            Modelos novos e seminovos com garantia e as melhores condições de financiamento.
          </p>
        </div>
        <div>
          <Link to="/vehicles" className={styles.heroCTA}>
            Ver Catálogo
          </Link>
        </div>
        <div className={styles.heroImage}>
          <img
            src="https://s1.1zoom.me/prev/528/Mercedes-Benz_2016_AMG_SLC_43_Red_Metallic_527476_600x400.jpg"
            alt="Carro destaque"
          />
        </div>
      </section>

      {/* Rodapé */}
      <Footer />
    </div>
  );
}

export default Home;
