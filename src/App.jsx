import { useState, useEffect } from "react";
import Entete from "./components/Entete.jsx";
import Recherche from "./components/Recherche.jsx";
import Cartes from "./components/Cartes.jsx";
// import de utils.js
import {
  recupererVelociste,
  formaterDonnee,
  filtrerVelocistes,
} from "./utils.js";
import "./index.css";

const url = "https://data.nantesmetropole.fr/api/explore/v2.1/catalog/datasets/244400404_velocistes-nantes-metropole/records?limit=-1"
function App() {
  const [velocistes, setVelocistes] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [commune, setCommune] = useState("");
  
  // ajoute un état pour gérer les erreurs
  const [chargement, setChargement] = useState(true);
  const [messageErreur, setMessageErreur] = useState(null);
  
  useEffect(() => {
    async function charger() {
      try {
        // 1. essaie de récupérer les données
        const brutes = await recupererVelociste(url);
        const formatees = brutes.map(formaterDonnee);
        setVelocistes(formatees);
        setMessageErreur(null); // Tout va bien, on efface les anciennes erreurs
      } catch (err) {
        // 2. Si ça plante (ex: pas de réseau)
        console.error("Erreur de chargement :", err);
        setMessageErreur(
          "Impossible de charger les données. Vérifie ta connexion.",
        );
      } finally {
        // 3. Quoi qu'il arrive (succès ou erreur), arrête le chargement
        setChargement(false);
      }
    }
    charger();
  }, []);

  // --- CALCULS (pas des états) ---
  const visibles = filtrerVelocistes(velocistes, recherche, commune);
  const communesDisponibles = [
    ...new Set(velocistes.map((velociste) => velociste.commune)),
  ].sort();

  return (
    // --- AFFICHAGE PRINCIPAL ---
    <>
      <Entete />
      <main className="conteneur">
        {/* 1. Message de chargement */}
        {chargement && <p role="status">Chargement des vélociste...</p>}

        {/* 2. Message d'erreur */}
        {messageErreur && (
          <p role="alert" className="erreur">
            Impossible de charger les données({messageErreur})
          </p>
        )}

        {/* 3. SI VIDE (Après chargement, sans erreur, et 0 données) */}
        {!chargement && !messageErreur && velocistes.length === 0 && (
          <p>Aucun vélociste à afficher pour le moment.</p>
        )}

        {/* 4. SI ON A DES DONNEES : on affiche la recherche, le compteur et les cartes */}
        {velocistes.length > 0 && (
          <>
            <Recherche
              recherche={recherche}
              setRecherche={setRecherche}
              commune={commune}
              setCommune={setCommune}
              communesDisponibles={communesDisponibles}
            />

            <p className="compteur">
              <strong>{visibles.length}</strong> vélociste(s) trouvé(s)
            </p>

            {visibles.length === 0 && (
              <p className="message-vide">
                Aucun vélociste ne correspond à ta recherche.
              </p>
            )}

            {/* ajoute className="liste-cartes" pour le CSS */}
            <div className="liste-cartes">
              {visibles.map((velociste) => (
                <Cartes key={velociste.id} velociste={velociste} />
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}

export default App;
