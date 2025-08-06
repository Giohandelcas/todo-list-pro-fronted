import { useNavigate } from "react-router-dom";

const HomePage = () => {
    const navigate = useNavigate();

    const goToAbout = () => {
        navigate("/register")
    }

    return (
        <>
            <div className="homeContainer">
                <h2>Home page</h2>
            <p>Por favor toma una opcion</p>
            <button onClick={goToAbout}>Registrarme</button>
            </div>
            
        </>
    )
}

export default HomePage;