// Shop settings — change these and refresh the page.
window.SHOP_CONFIG = {
  businessName: "SportCraft",
  slogan: "Play better.",
  tagline: "Racket stringing, strings, paddles and court gear.",

  // Your WhatsApp number with country code, digits only (e.g. "6591234567").
  whatsappNumber: "6580832959",

  currency: "$",

  // Stock sheet: the "Publish to web" CSV link of your Google Sheet. Leave empty to show no stock info.
  stockSheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSUh1E53pmu_AyphlJfeaRos0FAt2A1gMOyMnIaPf3eB9UkSilqq0lCgUhD3OdOL_8ISvqzWEiwKiBR/pub?gid=530926882&single=true&output=csv",

  // Restringing prices: the "Publish to web" CSV link of the stringing tab in your Google Sheet.
  // Leave empty to use the built-in list in data/stringing.js.
  stringingSheetUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSUh1E53pmu_AyphlJfeaRos0FAt2A1gMOyMnIaPf3eB9UkSilqq0lCgUhD3OdOL_8ISvqzWEiwKiBR/pub?gid=651945328&single=true&output=csv",

  // Places customers can drop off rackets for stringing (shown in the booking form).
  dropOffLocations: [
    "Yio Chu Kang (Bullion Park Condo)",
    "River Valley (La Crystal Condo)",
    "East (82 Figaro Street)",
  ],

  // Show "Only N left" when the quantity is at or below this number. Set to 0 to never show numbers.
  lowStockThreshold: 3,
};
