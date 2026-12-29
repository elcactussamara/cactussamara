// Fiche Google de l'agence (« El Cactus Rental Service » / « El Cactus Scooter Rental Service »).
// Source : lien de partage fourni par le client → https://share.google/DZycYe9diF3saLFWc
// Le CID identifie la fiche de façon stable (il ne change pas si le nom de la fiche change).
export const GOOGLE_CID = '12012962433484365544';

/** Ouvre la fiche Google Maps de Cactus (adresse, avis, horaires). */
export const GOOGLE_MAPS_URL = `https://maps.google.com/?cid=${GOOGLE_CID}`;

/** Carte intégrée centrée sur la fiche, dans la langue de la page. */
export const googleMapsEmbed = (lang: string) =>
  `https://maps.google.com/maps?cid=${GOOGLE_CID}&hl=${lang}&z=16&output=embed`;

/** Position de l'agence d'après la fiche Google (utilisée dans les données structurées). */
export const GEO = { latitude: 9.8827689, longitude: -85.5300783 };
