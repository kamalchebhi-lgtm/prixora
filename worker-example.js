// Exemple de Cloudflare Worker qui lit un CSV public
// À déployer séparément si un partenaire fournit un lien CSV

export default {
  async fetch(request) {
    const csvUrl = "https://exemple.com/inventaire.csv"; // Remplacer par le vrai lien
    
    try {
      const response = await fetch(csvUrl);
      const csvText = await response.text();
      
      // Parse simple du CSV (ligne 1 = en-têtes)
      const lines = csvText.trim().split("\n");
      const headers = lines[0].split(",");
      const cars = lines.slice(1).map(line => {
        const values = line.split(",");
        const car = {};
        headers.forEach((h, i) => car[h.trim()] = values[i]?.trim());
        return car;
      });

      return new Response(JSON.stringify(cars, null, 2), {
        headers: { "Content-Type": "application/json" }
      });
    } catch (e) {
      return new Response("Erreur lors de la lecture du flux", { status: 500 });
    }
  }
};
