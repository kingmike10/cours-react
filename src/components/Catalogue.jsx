import CarteProduit from "./CarteProduit";

const Catalogue = ({ produits, onAjouter }) => {
    if (!produits || produits.length === 0) {
        return <p>Aucun produit disponible.</p>;
    }
    return (
  <section>
    {produits.map((produit) => (<CarteProduit key={produit.id} {...produit} onAjouter={onAjouter} />))}
  </section>
);
}

export default Catalogue;