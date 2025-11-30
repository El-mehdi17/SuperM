import { useState } from "react"
import datadb from "./information.json"
import { addToCart }from "./Redux/redux"
import { useDispatch } from "react-redux"

export default function Products() {
  const open = import.meta.glob("./fruits/*.{png,jpg,jpeg,svg,webp,avif}", { eager: true })
  const imgs = Object.values(open).map(x => x.default)
  
  const [selected, setSelected] = useState(null)

  let dispatch=useDispatch()

  const back = () => setSelected(null)


  if (selected !== null) {
    const item = datadb[selected]
    return (
      <div className="hard">
        <img src={imgs[selected]} alt="" />
        <h2>{item.name}</h2>
        <h4>{item.Goût}</h4>
        <h3>{item.prix} DH<s style={{color:"#ccc",marginLeft:"30px",fontSize:"28px"}}>{item.prix+0.99} DH</s></h3>
        <h5>{item.Bienfaits}</h5>

        <table style={{ width:"30%"}}>
          <tr><th>Nutrient</th><th>Value</th></tr>
          <tr><td>Protein</td><td>{item.Protein}</td></tr>
          <tr><td>Fat</td><td>{item.Fat}</td></tr>
          <tr><td>Carbohydrates</td><td>{item.Carbohydrates}</td></tr>
        </table>
        <button onClick={()=>{dispatch(addToCart( { 
        name: item.name,
        prix: item.prix,
        img: imgs[selected],
        gout: item.Goût,
        protein: item.Protein,
        fat: item.Fat,
        carb: item.Carbohydrates}
        ));back()}} >Add</button>
        <button onClick={back}>Retour</button>
      </div>
    )
  }


  return (
    <div className="products">
      {imgs.map((x, i) => (
        <div key={i} className="card">
          <img onClick={() => setSelected(i)} src={x} alt={`fruit-${i}`} />
          <h3>Name: {datadb[i].name}</h3>
          <p>Prix: {datadb[i].prix} DH</p>
        </div>
      ))}
    </div>
  )
}
