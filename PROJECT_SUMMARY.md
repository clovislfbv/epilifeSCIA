# 📱 Emploi du Temps - Application React Native

**Une belle application iOS pour visualiser et gérer votre emploi du temps**

## ✨ Ce qui a été créé

### Architecture complète

```
✅ Parsing ICS        - Lecture du calendrier depuis l'URL
✅ Stockage local     - Cache 24h + Blacklist + Filtres
✅ 3 Vues             - Liste, Semaine, Mois
✅ Recherche          - Recherche en temps réel
✅ Filtrage           - Par type d'événement
✅ Pull-to-Refresh    - Actualisation manuelle
✅ Modal Détails      - Toutes les informations d'un événement
✅ Thème iOS          - Style natif clair/sombre
✅ Gestion Blacklist  - Masquer/Afficher les événements
```

## 📁 Fichiers créés

### Utilitaires
- `utils/icsParser.ts` - Parse les fichiers ICS et classe les événements
- `utils/storage.ts` - Gère le cache et les paramètres (AsyncStorage)
- `utils/dateUtils.ts` - Utilitaires pour les dates
- `utils/__tests__/icsParser.test.ts` - Tests du parser

### Hooks
- `hooks/useCalendarEvents.ts` - Hook central pour les événements

### Composants
- `components/ScheduleScreen.tsx` - Écran principal (orchestration)
- `components/ListView.tsx` - Vue liste groupée par date
- `components/WeekView.tsx` - Vue semaine
- `components/MonthView.tsx` - Vue calendrier du mois
- `components/EventCard.tsx` - Carte d'un événement
- `components/EventDetailModal.tsx` - Modal avec tous les détails
- `components/SearchFilterBar.tsx` - Barre de recherche + filtres
- `components/ViewSelector.tsx` - Sélecteur de vue (boutons)

### Configuration
- `constants/api.ts` - Configuration API et durée cache
- `constants/eventTypes.ts` - Classification des types d'événements
- `constants/Colors.ts` - Thèmes clair/sombre
- `constants/theme.ts` - Thème global (déjà existant)

### Pages
- `app/(tabs)/explore.tsx` - Intégration dans l'app principale
- `app/schedule.tsx` - Page alternative (optionnel)

### Documentation
- `SCHEDULE_APP_README.md` - Guide complet d'utilisation
- `INSTALLATION_GUIDE.md` - Instructions d'installation
- `CUSTOMIZATION_GUIDE.md` - Guide de personnalisation

## 🎯 Fonctionnalités

### ✅ Implémentées

1. **Chargement du calendrier**
   - Récupération depuis: `https://zeus.ionis-it.com/api/group/21/ics/...`
   - Parsing ICS complet
   - Gestion des erreurs

2. **3 Vues différentes**
   - 📋 **Liste**: Événements groupés par date
   - 📅 **Semaine**: Vue hebdomadaire
   - 📆 **Mois**: Calendrier avec indicateurs

3. **Recherche & Filtrage**
   - Recherche par titre, lieu, description
   - Filtres par type (Cours, Projet, Conférence, Atelier)
   - Réinitialisation rapide

4. **Mise à jour des données**
   - Pull-to-Refresh (tirer vers le bas)
   - Chargement automatique au démarrage
   - Cache 24h

5. **Gestion Blacklist**
   - Appui long sur un événement
   - Ajouter/Retirer de la liste noire
   - Persistance en cache local

6. **Détails complets**
   - Modal avec toutes les infos
   - Heure, durée, lieu
   - Type d'événement coloré
   - Description si disponible

7. **Design iOS natif**
   - Couleurs adaptées au thème
   - Support mode sombre automatique
   - Animations fluides
   - Haptic feedback

## 🚀 Démarrage rapide

```bash
# 1. Installation
cd epilifeSCIA
npm install
npm install @react-native-async-storage/async-storage date-fns expo-task-manager

# 2. Lancement
npm start

# 3. Tester (depuis le terminal Expo)
# - Appuyez sur 'i' pour iOS
# - Appuyez sur 'a' pour Android
# - Scannez le QR avec Expo Go
```

## 🔧 Configuration

### API
L'URL est configurée dans `constants/api.ts`:
```typescript
ICS_URL: "https://zeus.ionis-it.com/api/group/21/ics/Yzi0mVNPNp?startDate=2026-02-01"
```

### Cache
- Durée: 24 heures
- Stockage: AsyncStorage
- Clés: `@schedule_cache`, `@event_blacklist`, `@event_filters`

## 📊 Types d'événements

Classifiés automatiquement:
- 🎓 **Cours** - CM, TP, Examen, INFO8, PYTHON, Management, etc.
- 💼 **Projet** - PFEE, SAE, Business Week, Simulation
- 🎤 **Conférence** - Conférences, Kick-Off
- 🛠️ **Atelier** - Ateliers, Workshops, Handicap, etc.
- 📌 **Autres** - Tout le reste

## 🎨 Personnalisation

Trois guides disponibles:
1. **INSTALLATION_GUIDE.md** - Installation et prérequis
2. **SCHEDULE_APP_README.md** - Utilisation complète
3. **CUSTOMIZATION_GUIDE.md** - Personnaliser les couleurs, polices, etc.

## 📦 Dépendances

**Principales (déjà installées)**:
- react-native 0.81.5
- expo 54.0.32
- react-navigation 7.1.8

**Ajoutées**:
- @react-native-async-storage/async-storage - Stockage local
- date-fns - Gestion des dates
- expo-task-manager - Tâches en arrière-plan (optionnel)

**Existantes utilisées**:
- expo-icons (MaterialIcons)
- expo-haptics
- expo-router

## 🔄 Flux de données

```
ICS URL → Fetch → Parse ICS → Cache Local
                                   ↓
Search + Filters → Blacklist → Display Events
                                   ↓
                    Long Press → Modal Details
```

## ✅ Test fonctionnel

L'app est prête à être testée! Lancez `npm start` et:

1. ✅ Ouvrir l'écran "Emploi du Temps"
2. ✅ Voir les événements se charger
3. ✅ Basculer entre les 3 vues
4. ✅ Rechercher un événement
5. ✅ Filtrer par type
6. ✅ Appuyer long sur un événement
7. ✅ Masquer/Afficher un événement
8. ✅ Pull-to-Refresh pour actualiser

## 🎯 Próximas étapes (optionnel)

Pour améliorer further:
- [ ] Ajouter des notifications de rappel
- [ ] Exporter en PDF/Partage
- [ ] Sync avec Calendrier système
- [ ] Ajout manuel d'événements
- [ ] Stats et analytiques
- [ ] Mode hors-ligne amélioré
- [ ] Tests automatisés
- [ ] Build pour production

## 📝 Notes

- Tous les fichiers sont en TypeScript
- Style iOS pur (pas de Material Design)
- Compatible avec iPhone et iPad
- Dark mode automatique
- Pas de dépendances externes complexes

## 🆘 Support

Consultez les guides:
1. **Problèmes d'installation?** → INSTALLATION_GUIDE.md
2. **Comment utiliser l'app?** → SCHEDULE_APP_README.md
3. **Personnaliser le design?** → CUSTOMIZATION_GUIDE.md

---

**Application complète et prête à l'emploi!** 🎉

Lancez `npm start` et profitez de votre emploi du temps! 📅
