import i1 from "./imgs/i1.jpg";
import { BrowserRouter, Route, Routes, NavLink } from "react-router-dom";
import Products from "./products"

export default function Home() {
  return (
    
      <div className="hadHome">
       <h1>SuperM Home</h1>

        <p className="home-text" style={{ textAlign: "justify", width: "500px" }}>
          Manger sain est très important pour garder notre corps en bonne santé.
          Les aliments naturels comme les fruits, les légumes, les céréales
          complètes et les protéines maigres donnent à notre corps l’énergie dont
          il a besoin chaque jour.
          <br />
          Une alimentation équilibrée aide à renforcer le système immunitaire,
          améliore la concentration et réduit le risque de maladies. Elle permet
          aussi de garder un bon poids et d’avoir plus de force pour étudier,
          travailler ou faire du sport.
          <br />
          En choisissant des repas variés et en buvant beaucoup d’eau, nous
          aidons notre corps à rester fort et en bonne forme.
        </p>
         <h3 style={{ textAlign: "left", transform: "translate(-140px,0)" }}>
          <NavLink to="/products">← les produits</NavLink>
        </h3>

        <Routes>
          <Route className="product-link" path="/products" element={<Products />} />
        </Routes>
        <img src={i1} alt="----"  className="home-image" />
      </div>
   
  );
}
