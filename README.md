# 🌤️ Mini-station Météo

Petit projet pédagogique pour pratiquer la **programmation asynchrone en JavaScript** et la consommation d’**API HTTP**.

---

## 🎯 Objectifs

* Comprendre les bases de l’asynchrone : **callbacks**, **promesses**, **async / await**
* Utiliser `fetch` pour appeler des API
* Manipuler des réponses **JSON**
* Comprendre la relation **client / serveur**
* Construire des URL avec des **query parameters**
* Gérer les **erreurs** côté utilisateur

---

## 🧩 Fonctionnement général

1. L’utilisateur saisit le nom d’une ville
2. Un premier appel API récupère ses **coordonnées GPS**
3. Un second appel API utilise ces coordonnées pour récupérer la **température actuelle**
4. Les informations sont affichées à l’écran
5. En cas d’erreur, un message clair est montré à l’utilisateur

---

## 🌍 APIs utilisées

### 📍 OpenStreetMap – Geocoding

Permet de convertir le nom d’une ville en coordonnées GPS.

* Données utilisées : `lat`, `lon`
* Appel déclenché en premier

Exemple d’URL :

```
https://nominatim.openstreetmap.org/search?q=Paris&format=json&limit=1
```

---

### 🌡️ Open-Météo

Permet de récupérer la météo actuelle à partir d’une latitude et d’une longitude.

* Donnée affichée : `current.temperature_2m`
* Appel déclenché uniquement si les coordonnées sont valides

Exemple d’URL :

```
https://api.open-meteo.com/v1/forecast?latitude=48.85&longitude=2.35&current=temperature_2m
```

---

## 🧠 Architecture JavaScript

* `fetchCoordinates(city)`

  * Appelle l’API OpenStreetMap
  * Vérifie que la ville existe
  * Retourne latitude et longitude

* `fetchWeather(lat, lon)`

  * Appelle l’API Open-Météo
  * Retourne la température actuelle

Les deux fonctions sont **asynchrones** et utilisent `async / await`.

---

## ❌ Gestion des erreurs

* Si la ville n’existe pas :

  * Message affiché : **"Ville non trouvée"**
  * Aucun appel à l’API météo

* Les erreurs réseau ou API sont interceptées avec `try / catch`

---

## 🖥️ Interface

* HTML et CSS fournis
* JavaScript uniquement à implémenter
* Interaction via un champ texte et un bouton

---

## ✅ Résultat attendu

* Affichage des coordonnées GPS
* Affichage de la température actuelle
* Message d’erreur clair si saisie invalide

---

💪 Kata idéal pour consolider les bases de l’asynchrone et la consommation d’API en JavaScript.
