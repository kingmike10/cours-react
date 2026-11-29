const CarteProduit=({nom,prix,stock,onAjouter})=>(
<article>
    <h2>{nom}</h2>
    <p>Prix: {prix}€</p>
    <p>{stock===0?"Rupture":`En stock (${stock})`}</p>
    {onAjouter&&(
      <button onClick={() => onAjouter(nom)} disabled={stock===0}>
        Ajouter au panier
      </button>
    )}
</article>);

export default CarteProduit;