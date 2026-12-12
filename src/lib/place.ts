export const placeQuery = "Trnavská cesta 106, 821 01 Bratislava";

// The studio's Google Business Profile ("Thajské Masáže MAITHAN Bratislava"), by its Maps CID.
// Opens the studio's own page (with its reviews), not just the address.
export const placeCid = "11124618286243940997";
export const mapsUrl = `https://www.google.com/maps?cid=${placeCid}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(placeQuery)}&output=embed`;
