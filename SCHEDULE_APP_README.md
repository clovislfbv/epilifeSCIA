# Emploi du Temps - Application iOS

Une belle application React Native pour afficher votre emploi du temps avec un style natif iOS.

## 🎯 Caractéristiques

- ✅ **Chargement automatique** de l'emploi du temps depuis l'API
- ✅ **Multiple vues** : Liste, Semaine, Mois
- ✅ **Recherche d'événements** en temps réel
- ✅ **Filtrage par type** d'événement (Cours, Projet, Conférence, Atelier, etc.)
- ✅ **Pull-to-refresh** pour actualiser manuellement
- ✅ **Mise en cache locale** pour un accès hors-ligne
- ✅ **Liste noire (Blacklist)** pour masquer/afficher les événements
- ✅ **Style natif iOS** avec support du mode sombre
- ✅ **Détails complets** des événements (date, heure, lieu, description)

## 🚀 Installation

### Prérequis
- Node.js 16+
- Expo CLI
- npm ou yarn

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Installer les packages supplémentaires
npm install @react-native-async-storage/async-storage date-fns expo-task-manager

# 3. Démarrer l'application
npm start

# 4. Ouvrir sur iOS
# Appuyez sur 'i' ou scannez le code QR avec l'app Expo Go
```

## 📱 Utilisation

### Navigation
- **Onglet "Emploi du Temps"** : Affiche votre calendrier
- Sélectionnez la vue : Liste, Semaine ou Mois
- Appuyez longuement sur un événement pour voir les détails

### Recherche et Filtres
1. Tapez dans la barre de recherche pour trouver un événement
2. Cliquez sur l'icône filtre pour filtrer par type
3. Sélectionnez les types à afficher

### Gestion de la Liste Noire
1. Appuyez longuement sur un événement
2. Dans le modal de détails, cliquez "Masquer" pour l'ajouter à la liste noire
3. Cliquez "Afficher" pour le retirer de la liste noire

### Actualisation
- **Pull-to-Refresh** : Glissez vers le bas pour actualiser
- **Automatique** : L'app charge les données au démarrage

## 🏗️ Architecture

### Structure des fichiers
```
utils/
├── icsParser.ts          # Parse les fichiers ICS
└── storage.ts            # Gère le cache et la blacklist

hooks/
└── useCalendarEvents.ts  # Hook principal pour les événements

components/
├── ScheduleScreen.tsx    # Écran principal
├── ListView.tsx          # Vue liste
├── WeekView.tsx          # Vue semaine
├── MonthView.tsx         # Vue mois
├── EventCard.tsx         # Composant d'événement
├── EventDetailModal.tsx  # Modal de détails
├── SearchFilterBar.tsx   # Barre de recherche et filtres
└── ViewSelector.tsx      # Sélecteur de vue
```

### Flux de données
1. `useCalendarEvents` récupère les événements depuis l'URL ICS
2. Les données sont parsées avec `icsParser`
3. Les événements sont cachés localement avec `storage`
4. La recherche et les filtres sont appliqués
5. Les vues affichent les événements filtrés

## 🔧 Configuration

### URL de l'API
Par défaut, l'app utilise cette URL :
```
https://zeus.ionis-it.com/api/group/21/ics/Yzi0mVNPNp?startDate=2026-02-01
```

Pour changer l'URL, modifiez `useCalendarEvents.ts` :
```typescript
const ICS_URL = "votre-nouvelle-url";
```

### Cache
- **Durée** : 24 heures
- **Stockage** : AsyncStorage
- **Clés** : 
  - `@schedule_cache` : Événements
  - `@schedule_cache_timestamp` : Timestamp du cache
  - `@event_blacklist` : Liste noire
  - `@event_filters` : Filtres actifs

## 🎨 Personnalisation

### Couleurs des types d'événements
Modifiez `getEventColor()` dans `EventCard.tsx` :
```typescript
const getEventColor = (type: string) => {
  switch (type) {
    case "Cours":
      return "#3B82F6"; // Bleu
    case "Projet":
      return "#10B981"; // Vert
    case "Conférence":
      return "#8B5CF6"; // Violet
    // ...
  }
};
```

### Classification des événements
Modifiez `getEventType()` dans `icsParser.ts` pour ajuster comment les événements sont classifiés.

## 📊 Types d'événements

- **Cours** : CM, TP, Examen
- **Projet** : PFEE, SAE, Business Week
- **Conférence** : Conférences
- **Atelier** : Ateliers, Kick-Off
- **Autres** : Tous les autres événements

## 🐛 Dépannage

### L'app ne charge pas les événements
1. Vérifiez la connexion internet
2. Vérifiez que l'URL de l'API est correcte
3. Vérifiez les logs dans la console Expo

### Le cache n'est pas mis à jour
1. Effectuez un Pull-to-Refresh
2. Ou attendez 24h que le cache expire
3. Ou nettoyez le cache dans AsyncStorage

### Problèmes de performance
1. Réduisez le nombre d'événements avec les filtres
2. Utilisez la vue Mois pour voir une meilleure performance
3. Videz le cache si trop volumineux

## 📚 Technologies utilisées

- **React Native** 0.81.5
- **Expo** 54.0.32
- **date-fns** : Gestion des dates
- **AsyncStorage** : Stockage local
- **React Navigation** : Navigation

## 📄 Licence

MIT

## 👨‍💻 Auteur

Créé avec ❤️ pour simplifier votre emploi du temps
