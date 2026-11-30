function Recherche({
  recherche,
  setRecherche,
  commune,
  setCommune,
  communesDisponibles,
}) {
  return (
    <>
      <section className="filtres">
        <div className="filtre">
          <label htmlFor="recherche-velociste">Rechercher un vélociste</label>
          <input
            id="recherche-velociste"
            type="search"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />
          {recherche !== "" && (
            <button type="button" onClick={() => setRecherche("")}>
              Effacer
            </button>
          )}
        </div>

        <div className="filtre">
          <label htmlFor="filtre-commune">Filtrer par commune</label>
          <select
            id="filtre-commune"
            value={commune}
            onChange={(event) => setCommune(event.target.value)}
          >
            <option value="">Toutes les communes</option>
            {communesDisponibles.map((nomCommune) => (
              <option key={nomCommune} value={nomCommune}>
                {nomCommune}
              </option>
            ))}
          </select>
        </div>
      </section>
    </>
  );
}

export default Recherche;
