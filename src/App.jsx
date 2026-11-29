import Entete from "./components/Entete";
import Section from "./components/Section";
import Catalogue from "./components/Catalogue";

const produits = [ { id: 1, nom: "Clavier", prix: 50, stock: 3 }, 
  { id: 2, nom: "Souris", prix: 25, stock: 0 },
   { id: 3, nom: "Écran", prix: 200, stock: 5 },];

 const App = () => {
  const ajouter = (nom) => console.log(`${nom} ajouté au panier`);

  return (
    <>
      <Entete nom="Ma boutique" />
      <main>
        <Section titre="Nos produits">
          <Catalogue produits={produits} onAjouter={ajouter} />
        </Section>
      </main>
    </>
  );
};

export default App;