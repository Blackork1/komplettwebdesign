import Package from '../models/Package.js';

export async function getPricing(req, res) {
  const packages = await Package.fetchAll();
  res.render('pricing', { packages, title: "Webdesign-Pakete", description: "Einmalzahlung und Abonnement für die verfügbaren Pakete." });
}
