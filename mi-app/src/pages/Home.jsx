import Header from "../components/Header";
import Footer from "../components/Footer"
import "./Home.css";
import react from "../assets/react.svg"

function Home() {
    return(
    <div className="grid-container">
        <div className="cabecera"><Header /></div>
        <main>
            <h2>Esto es el main de la web</h2>
            <img src={react} alt="" />
        </main>
        <div className="footer"><Footer /></div>
    </div>
    );
}

export default Home;