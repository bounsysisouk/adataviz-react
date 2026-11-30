import { useState } from "react";

function Cartes({ velociste }) {
  //EXO 2 Chaque carte à son etat
  const [ouvert, setOuvert] = useState(false);
  //EXO 1 chaque bouton ecris le nom de sa carte
  const ouvrirCarte = () => {
    console.log(velociste.nomEnseigne);
    setOuvert(!ouvert);
  };
  return (
    <>
      <article className="carte-velociste">
        <h3>{velociste.nomEnseigne}</h3>
        <p>
          {velociste.adresse}, {velociste.codePostal}, {velociste.commune}
        </p>
        <p>{velociste.adresseEmail}</p>

        {/* EXO 3 : le texte dit ce qu'il va faire */}

        <button onClick={ouvrirCarte} aria-expanded={ouvert}>
          {ouvert ? "Masquer les details" : "Voir les details"}
        </button>
        {ouvert && ( // EXO 2 : champs de plus quand la cartes est ouverte
          <section>
            <p>Téléphone : {velociste.telephone}</p>
            <p>Services : {velociste.services.join(", ")}</p>
            {velociste.lien && (
              <a href={velociste.lien} target="_blank" rel="noreferrer">
                Site web
              </a>
            )}
          </section>
        )}
      </article>
    </>
  );
}

export default Cartes;
