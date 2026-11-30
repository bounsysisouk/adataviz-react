// RECHERCHE PAR NOM (accepte les donnees brutes ou Formater)

export const filtrerParNom = (velocistes, recherche) => {
    return velocistes.filter((velociste) => {
        const nom = velociste.nom_enseigne ?? velociste.nomEnseigne ?? "";
           return nom.trim().toLowerCase().includes(recherche.trim().toLowerCase());
    });
};

// COMBINE RECHERHCE PAR NOM ET COMMUNE

export const filtrerVelocistes = (velocistes, recherche, commune) => {
    const parNom = filtrerParNom(velocistes, recherche);

    if (commune === "") {
        return parNom
    }
    return parNom.filter((velociste) => {
        return velociste.commune === commune;
    });
};

// EXTRAIRE SERVICES

export const extraireServices = (velociste) => {
    const services = []
    // Afffiche les champs de l'API concernant la vente 
    const champsVente = [
        velociste.vente
    ];
    // Affiche les champs de l'API concernant la location    
    const champsLocation = [
        velociste.location
    ];
    // Affiche le champ de l'API concernant la réparation
    const champsReparations = [
        velociste.reparation
    ];
    // Affiche le champ de l'API concernant l'itinérance
    const ChampsItinerance = [
        velociste.itinerance
    ];
    // Affiche le champs de l'API concernant l'electrification
    const ChampsElectrification = [
        velociste.electrification
    ];
    // Ajout les champs si au moins un element correspond avec (.some())
    if (champsVente.some((valeur) => valeur === "oui")) {
        services.push("Vente de vélos");
    }
    if (champsLocation.some((valeur) => valeur === "oui")) {
        services.push("Location de vélos");
    }
    if (champsReparations.some((valeur) => valeur === "oui")) {
        services.push("Réparation");
    }
    if (ChampsItinerance.some((valeur) => valeur === "oui")) {
        services.push("Itinérance")
    }
    if (ChampsElectrification.some((valeur) => valeur === "oui")) {
        services.push("Electrification")
    }
    return services;
};

// FORMATER LES DONNEES (TRANSFORME LES DONNEE DE L'API)
/**
 * formatage de donnee
 * @param {*} item 
 * @returns 
 */
export const formaterDonnee = (item) => {
    return {
        id: String(item.objectid),
        nomEnseigne: item.nom_enseigne ?? "Nom manquant",
        adresse: item.adresse ?? "Adresse non renseignée",
        commune: item.commune ?? "Commune non renseignée",
        codePostal: item.code_insee ?? "Non renseigné",
        telephone: item.telephone ?? "Téléphone non renseigné",
        lien: item.lien_web ?? "site web non renseigné",
        services: extraireServices(item)
    };
};

export const recupererVelociste = async (url) => {
    try {
        
        const reponse = await fetch(url);
        if (!reponse.ok) {
            throw new Error("Erreur HTTP " + reponse.status)
        }
        const data = await reponse.json();
        return data.results;

    } catch (erreur) {
        console.error("Erreur :", erreur)
        return []
    };
}




const config = {
    "version": 1.0,
    filtrerParNom,
    filtrerVelocistes,
    extraireServices,
    formaterDonnee,
    recupererVelociste

};


export default config