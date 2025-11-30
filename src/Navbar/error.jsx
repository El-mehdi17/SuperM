import { NavLink } from "react-router-dom";
import "./Error.css";

export default function Error() {

    return (<>
        <div className="error-container">
            
            <h1 className="error-title">404</h1>
            <p className="error-text">Oups ! La page que vous cherchez n'existe pas.</p>

            <NavLink to="/" className="error-button">
                Retour à l'accueil
            </NavLink>
        </div>
   

        

        <div className="hi" >
            <h1>error: il faut retoure sur page de Accueil
            </h1>
        </div>
        </>

    );
}
