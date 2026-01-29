# 📚 Index - Documentation Emploi du Temps

Bienvenue! Voici la documentation complète pour votre application d'emploi du temps.

## 🚀 Commencer rapidement

### 1. **Installation** (5 min)
👉 Lire: [`INSTALLATION_GUIDE.md`](./INSTALLATION_GUIDE.md)
- Prérequis
- Installation des dépendances
- Démarrage de l'app
- Dépannage

### 2. **Utilisation** (10 min)
👉 Lire: [`SCHEDULE_APP_README.md`](./SCHEDULE_APP_README.md)
- Caractéristiques
- Navigation
- Recherche et filtres
- Gestion de la liste noire

### 3. **Architecture** (Technique)
👉 Lire: [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md)
- Vue d'ensemble du projet
- Fichiers créés
- Flux de données
- Technologies

## 🎨 Personnalisation

Pour modifier l'apparence ou le comportement:

👉 Lire: [`CUSTOMIZATION_GUIDE.md`](./CUSTOMIZATION_GUIDE.md)

**Sections couverts**:
- 🎨 Couleurs (par type d'événement)
- 🔤 Polices et typographie
- 🌐 Localisation (langues)
- ⚙️ Configuration API
- 📊 Comportements
- 🚀 Optimisations

## 📂 Structure du projet

```
epilifeSCIA/
│
├── 📄 INSTALLATION_GUIDE.md      ← Commencez ici
├── 📄 SCHEDULE_APP_README.md     ← Guide d'utilisation
├── 📄 CUSTOMIZATION_GUIDE.md     ← Personnalisation
├── 📄 PROJECT_SUMMARY.md         ← Vue d'ensemble
├── 📄 INDEX.md                   ← Vous êtes ici!
│
├── utils/                        ← Logique métier
│   ├── icsParser.ts             (Parse ICS)
│   ├── storage.ts               (Cache local)
│   ├── dateUtils.ts             (Dates)
│   └── __tests__/
│
├── hooks/                        ← Logique React
│   └── useCalendarEvents.ts      (Hook principal)
│
├── components/                   ← Composants UI
│   ├── ScheduleScreen.tsx        (Orchestration)
│   ├── ListView.tsx              (Vue liste)
│   ├── WeekView.tsx              (Vue semaine)
│   ├── MonthView.tsx             (Vue mois)
│   ├── EventCard.tsx             (Événement)
│   ├── EventDetailModal.tsx      (Détails)
│   ├── SearchFilterBar.tsx       (Recherche)
│   └── ViewSelector.tsx          (Vues)
│
├── constants/                    ← Configuration
│   ├── api.ts                   (API)
│   ├── eventTypes.ts            (Types)
│   └── Colors.ts                (Thèmes)
│
└── app/(tabs)/
    └── explore.tsx              (Écran principal)
```

## 🎯 Selon vos besoins

### "Je veux juste lancer l'app"
1. Ouvrez `INSTALLATION_GUIDE.md`
2. Suivez les étapes
3. ✅ Fait!

### "Je veux apprendre comment ça marche"
1. Lisez `PROJECT_SUMMARY.md`
2. Explorez les fichiers de `components/`
3. Comprenez le flux dans `hooks/useCalendarEvents.ts`

### "Je veux changer les couleurs"
1. Allez à `CUSTOMIZATION_GUIDE.md` → Couleurs
2. Modifiez `components/EventCard.tsx`
3. Reloadez (R dans Expo)

### "J'ai un problème"
1. Consultez **Dépannage** dans `INSTALLATION_GUIDE.md`
2. Vérifiez les logs Expo
3. Essayez `npm start -c` (clear cache)

### "Je veux ajouter une fonctionnalité"
1. Lisez `CUSTOMIZATION_GUIDE.md` → Cas d'usage
2. Modifiez le fichier approprié
3. Testez avec Expo

## 🔗 Fichiers par domaine

### Domaine: Récupération des données
- `utils/icsParser.ts` - Parse le calendrier
- `hooks/useCalendarEvents.ts` - Récupère et met à jour
- `constants/api.ts` - URL et config

### Domaine: Stockage
- `utils/storage.ts` - Cache, blacklist, filtres
- `constants/api.ts` - Clés AsyncStorage

### Domaine: Affichage
- `components/ScheduleScreen.tsx` - Orchestration
- `components/ListView.tsx` - Liste
- `components/WeekView.tsx` - Semaine
- `components/MonthView.tsx` - Mois
- `components/EventCard.tsx` - Carte
- `components/ViewSelector.tsx` - Sélecteur

### Domaine: Interaction utilisateur
- `components/SearchFilterBar.tsx` - Recherche/filtres
- `components/EventDetailModal.tsx` - Détails
- `utils/storage.ts` - Blacklist

### Domaine: Utilitaires
- `utils/dateUtils.ts` - Fonctions date
- `constants/eventTypes.ts` - Classification
- `constants/Colors.ts` - Thèmes

## 📋 Checklist de mise en route

- [ ] Lire `INSTALLATION_GUIDE.md`
- [ ] Exécuter `npm install`
- [ ] Exécuter `npm start`
- [ ] Tester l'app sur votre appareil
- [ ] Consulter `SCHEDULE_APP_README.md` pour les fonctionnalités
- [ ] (Optionnel) Consulter `CUSTOMIZATION_GUIDE.md` pour personnaliser

## 🆘 Besoin d'aide?

### Questions fréquentes

**Q: L'app ne démarre pas**
A: Consultez "Port en utilisation" dans `INSTALLATION_GUIDE.md`

**Q: Pas d'événements affichés**
A: Consultez "Problèmes de chargement" dans `SCHEDULE_APP_README.md`

**Q: Comment changer la couleur d'un type?**
A: Consultez "Couleurs des types" dans `CUSTOMIZATION_GUIDE.md`

**Q: Comment changer l'URL de l'API?**
A: Modifiez `constants/api.ts` (voir `CUSTOMIZATION_GUIDE.md`)

### Où trouver les réponses

| Sujet | Où chercher |
|-------|------------|
| Installation | INSTALLATION_GUIDE.md |
| Utilisation | SCHEDULE_APP_README.md |
| Architecture | PROJECT_SUMMARY.md |
| Personnalisation | CUSTOMIZATION_GUIDE.md |
| Dépannage | INSTALLATION_GUIDE.md → Dépannage |

## 🚀 Prochaines étapes

Une fois l'app en marche:

1. **Explorez** les différentes vues (Liste, Semaine, Mois)
2. **Testez** la recherche et les filtres
3. **Personnalisez** selon vos préférences
4. **Partagez** avec d'autres utilisateurs!

## 📞 Contacts & Support

Pour des informations spécifiques:
- 📖 Documentation: Voir les fichiers `.md` ci-dessus
- 🐛 Bugs: Vérifiez les logs Expo (`npm start`)
- 🎨 Design: Consultez `CUSTOMIZATION_GUIDE.md`

---

## 📖 Résumé des guides

| Guide | Durée | Contenu |
|-------|-------|---------|
| **INSTALLATION_GUIDE.md** | 5 min | Setup et prérequis |
| **SCHEDULE_APP_README.md** | 10 min | Guide utilisateur |
| **PROJECT_SUMMARY.md** | 15 min | Architecture technique |
| **CUSTOMIZATION_GUIDE.md** | 20 min | Personnalisation |
| **INDEX.md** | 5 min | Navigation (ce fichier) |

---

**Vous êtes prêt!** 🎉

Commencez par [`INSTALLATION_GUIDE.md`](./INSTALLATION_GUIDE.md) ou allez directement à [`SCHEDULE_APP_README.md`](./SCHEDULE_APP_README.md) si vous êtes impatient!

```bash
npm start
```

**Bon développement!** 🚀
