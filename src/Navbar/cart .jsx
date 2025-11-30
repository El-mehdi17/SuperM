import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { removeFromCart, clearCart } from "./Redux/redux";

export default function Cart() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const [quantities, setQuantities] = useState({});
  const [totalPrice, setTotalPrice] = useState(0);

  const increase = (i) => {
    setQuantities(q => ({
      ...q,
      [i]: (q[i] || 0) + 1,
    }));
  };

  const decrease = (i) => {
    setQuantities(q => ({
      ...q,
      [i]: q[i] && q[i] > 0 ? q[i] - 1 : 0,
    }));
  };

  // 🔥 Calcul automatique du total
  useEffect(() => {
    let total = 0;
    items.forEach((item, i) => {
      const qty = quantities[i] || 0;
      total += item.prix * qty;// total =total +(item.prix * qty
    });
    setTotalPrice(total);
  }, [quantities, items]);

  return (
    <div className="cart">
      <h2>Votre Panier</h2>

      {items.length === 0 ? (
        <p>Panier vide</p>
      ) : (
        items.map((item, i) => {
          const qty = quantities[i] || 0;

          return (
            <div className="cardb" key={i}>
              <div className="imgBox">
                <img src={item.img} alt={item.name} />
              </div>

              <div className="infoBox">
                <h3>Name: {item.name}</h3>
                <p>Prix: {item.prix} DH</p>

                <div className="quantity">
                  <button className="btnm" onClick={() => decrease(i)}>-</button>

                  <span className="num">{qty}</span>

                  <button className="btnp" onClick={() => increase(i)}>+</button>
                </div>

                <span>Total: {item.prix * qty} DH</span>

                {/* 🔥 Supprimer un seul produit */}
                <button
                  className="btni"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Supprimer
                </button>
              </div>
            </div>
          );
        })
      )}

     
      <h3>Total général : {totalPrice} DH</h3>

    
      {items.length > 0 && (
        <button className="btni" onClick={() => dispatch(clearCart())}>
          Vider le panier
        </button>
      )}
    </div>
  );
}
