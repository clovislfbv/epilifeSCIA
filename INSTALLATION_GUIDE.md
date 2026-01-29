# Guide d'installation - Application Emploi du Temps

## 📋 Prérequis

- **Node.js** 16 ou supérieur
- **npm** ou **yarn**
- **Expo CLI** (installation: `npm install -g expo-cli`)
- Pour iOS: Xcode (Mac) ou Expo Go sur iPhone

## 🔧 Installation

### 1. Dépendances principales
L'application utilise les packages suivants qui sont déjà inclus:
- `react-native` 0.81.5
- `expo` 54.0.32
- `react-navigation` pour la navigation
- `expo-router` pour le routing

### 2. Dépendances supplémentaires à installer

Si vous n'avez pas encore installé les dépendances supplémentaires:

```bash
cd epilifeSCIA
npm install @react-native-async-storage/async-storage date-fns expo-task-manager
```

### 3. Structure après installation

Après l'installation, vous devriez avoir:

```
epilifeSCIA/
├── node_modules/
├── utils/
│   ├── icsParser.ts        (Parser ICS)
│   ├── storage.ts          (Gestion du cache)
│   ├── dateUtils.ts        (Utilitaires de date)
│   └── __tests__/
├── hooks/
│   └── useCalendarEvents.ts (Hook principal)
├── components/
│   ├── ScheduleScreen.tsx
│   ├── ListView.tsx
│   ├── WeekView.tsx
│   ├── MonthView.tsx
│   ├── EventCard.tsx
│   ├── EventDetailModal.tsx
│   ├── SearchFilterBar.tsx
│   └── ViewSelector.tsx
├── constants/
│   ├── api.ts              (Configuration API)
│   ├── eventTypes.ts       (Types d'événements)
│   ├── Colors.ts           (Thèmes)
│   └── theme.ts
├── app/
│   ├── _layout.tsx
│   ├── schedule.tsx
│   ├── modal.tsx
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx
│       └── explore.tsx     (Écran principal)
├── assets/
├── package.json
└── SCHEDULE_APP_README.md
```

## 🚀 Démarrage

### Via Expo Go (Méthode recommandée)

```bash
# 1. Aller dans le répertoire
cd epilifeSCIA

# 2. Démarrer le serveur
npm start

# 3. Options:
# - Appuyez sur 'i' pour ouvrir sur iOS Simulator (Mac)
# - Appuyez sur 'a' pour ouvrir sur Android Emulator
# - Scannez le code QR avec Expo Go sur votre appareil
```

### Via développement iOS direct (Mac uniquement)

```bash
npm run ios
```

### Via le web (pour tester)

```bash
npm run web
```

## 📦 Packages utilisés

| Package | Version | Usage |
|---------|---------|-------|
| react-native | 0.81.5 | Framework natif |
| expo | 54.0.32 | Plateforme |
| react-navigation | ~7.1.8 | Navigation |
| expo-router | ~6.0.22 | Routing |
| @react-native-async-storage | latest | Stockage local |
| date-fns | latest | Gestion des dates |
| expo-icons | 15.0.3 | Icônes |
| expo-haptics | 15.0.8 | Retours haptiques |

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine (optionnel):

```
# API Configuration
API_ICS_URL=https://zeus.ionis-it.com/api/group/21/ics/Yzi0mVNPNp?startDate=2026-02-01

# Cache
CACHE_DURATION=86400000

# Refresh interval (6 heures)
AUTO_REFRESH_INTERVAL=21600000
```

### Modification de l'API

Si vous changeZ d'API ICS, modifiez `constants/api.ts`:

```typescript
export const API_CONFIG = {
  ICS_URL: "votre-nouvelle-url-ics",
  // ...
};
```

## 🔄 Mise à jour des dépendances

Pour mettre à jour les dépendances:

```bash
npm update
# ou
npm install
```

## 🐛 Dépannage

### Port déjà en utilisation
```bash
# Expo utilisera automatiquement le port suivant (8082, 8083, etc.)
# Ou tuez manuellement le processus:
lsof -i :8081
kill -9 <PID>
```

### Cache problématique
```bash
# Clear cache Expo:
expo start -c

# Ou:
expo start --clear
```

### Modules non trouvés
```bash
# Réinstallez les dépendances:
rm -rf node_modules package-lock.json
npm install
```

### Problèmes avec AsyncStorage
```bash
# Assurez-vous que c'est bien installé:
npm install @react-native-async-storage/async-storage
```

## 📱 Tester sur appareil réel

### iOS avec Expo Go

1. Installez **Expo Go** depuis l'App Store
2. Lancez `npm start`
3. Scannez le code QR avec votre appareil
4. L'app démarre automatiquement

### iOS en développement (build EAS)

```bash
npm install -g eas-cli
eas build --platform ios
```

## 📊 Vérifier la santé du projet

```bash
# Lint:
npm run lint

# Vérifier les erreurs TypeScript:
npx tsc --noEmit
```

## 🎯 Points d'entrée

- **Main**: `app/_layout.tsx`
- **Tabs Navigation**: `app/(tabs)/_layout.tsx`
- **Schedule Screen**: `app/(tabs)/explore.tsx` (importe `ScheduleScreen`)
- **Schedule Logic**: `components/ScheduleScreen.tsx`

## 💡 Conseils

1. **Mode développement**: Gardez `npm start` actif et modifiez les fichiers
2. **Rechargement**: Appuyez sur 'r' pour recharger l'app
3. **Logs**: Ouvrez la console Expo pour voir les logs
4. **Performance**: Utilisez React DevTools intégré à Expo

## 📞 Support

En cas de problème:

1. Consultez le README principal (`SCHEDULE_APP_README.md`)
2. Vérifiez les logs de la console
3. Testez avec `npm start -c` (clear cache)
4. Réinstallez les dépendances si nécessaire

---

**Prêt à lancer l'app!** 🚀

```bash
cd epilifeSCIA
npm install
npm start
```
