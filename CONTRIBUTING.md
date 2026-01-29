# 👨‍💻 Guide pour les Contributeurs

Merci de contribuer à cette application! Ce guide vous aidera à comprendre la structure et à faire des contributions de qualité.

## 🏗️ Architecture

### Couches

```
┌─────────────────────────────────┐
│     UI Layer (Composants)       │  ← Affichage
├─────────────────────────────────┤
│   Logic Layer (Hooks)           │  ← Logique métier
├─────────────────────────────────┤
│  Utilities & Services           │  ← Utilitaires
├─────────────────────────────────┤
│   Native & External APIs        │  ← Système
└─────────────────────────────────┘
```

### Flux de données

```
API ICS
  ↓
useCalendarEvents (Hook)
  ↓
icsParser.ts (Parse)
  ↓
storage.ts (Cache)
  ↓
Components (Affichage)
```

## 📝 Standards de code

### TypeScript
- ✅ Toujours typer les props et retours
- ✅ Utiliser `interface` pour les props
- ✅ Éviter `any`

```typescript
interface MyComponentProps {
  title: string;
  onPress: () => void;
  count?: number;  // Optional
}

export default function MyComponent({ title, onPress, count = 0 }: MyComponentProps) {
  // ...
}
```

### Nommage

- **Composants**: PascalCase (`EventCard.tsx`)
- **Fonctions/variables**: camelCase (`parseICS()`)
- **Constantes**: UPPER_SNAKE_CASE (`MAX_RETRIES`)
- **Fichiers**: kebab-case si multi-mots (`event-card.tsx`)

### Organisation des imports

```typescript
// 1. React/Native imports
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// 2. Third-party imports
import { format } from 'date-fns';
import { MaterialIcons } from '@expo/vector-icons';

// 3. Local imports
import { CalendarEvent } from '../utils/icsParser';
import { useCalendarEvents } from '../hooks/useCalendarEvents';

// 4. Constants
import Colors from '../constants/Colors';
```

## 🔄 Workflow pour une contribution

### 1. Créer une branche
```bash
git checkout -b feature/nom-de-la-fonctionnalité
```

### 2. Faire les changements
- Modifiez seulement ce qui est nécessaire
- Un commit = une fonctionnalité logique
- Testez avant de commit

### 3. Écrire un bon message de commit
```
fix: Corriger le parsing des dates ISO
feature: Ajouter la vue mensuelle
docs: Mettre à jour le README

Format: [type]: [description]
Types: fix, feature, docs, style, refactor, test, chore
```

### 4. Tester
```bash
# Clear cache et reload
npm start -c
```

## 🎯 Points d'extension

### Ajouter un nouveau type d'événement

1. Modifiez `utils/icsParser.ts`:
```typescript
if (normalizedSummary.includes("MON_NOUVEAU_TYPE")) {
  return "Mon Type";
}
```

2. Modifiez `components/EventCard.tsx`:
```typescript
case "Mon Type":
  return "#COULEUR";
```

### Ajouter une nouvelle vue

1. Créez `components/MyView.tsx`:
```typescript
interface MyViewProps {
  events: CalendarEvent[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onEventLongPress: (event: CalendarEvent) => void;
  blacklist: string[];
}

export default function MyView(props: MyViewProps) {
  // ...
}
```

2. Modifiez `components/ScheduleScreen.tsx`:
```typescript
type ViewType = "list" | "week" | "month" | "myview";

{currentView === "myview" && (
  <MyView {...props} />
)}
```

3. Modifiez `components/ViewSelector.tsx`:
```typescript
const views = [
  // ...
  { type: "myview", icon: "icon-name", label: "Ma Vue" },
];
```

### Ajouter un filtre

1. Modifiez `components/SearchFilterBar.tsx` si nécessaire
2. La logique est dans `hooks/useCalendarEvents.ts` (fonction `applyFiltersAndSearch`)

### Ajouter du stockage

1. Modifiez `utils/storage.ts`:
```typescript
export async function saveMyData(data: MyType): Promise<void> {
  try {
    await AsyncStorage.setItem("@my_data_key", JSON.stringify(data));
  } catch (err) {
    console.error("Error saving data:", err);
  }
}
```

## 🧪 Tests

### Tester manuellement

1. Lancez `npm start`
2. Ouvrez l'app sur votre appareil
3. Testez les cas:
   - Événements chargés ✓
   - Recherche fonctionne ✓
   - Filtres appliqués ✓
   - Pull-to-refresh ✓
   - Appui long sur événement ✓
   - Modal détails ✓
   - Mode sombre ✓

### Ajouter des tests unitaires

```typescript
// Dans utils/__tests__/myFeature.test.ts
import { myFunction } from '../myFeature';

export function testMyFeature() {
  const result = myFunction('input');
  console.assert(result === 'expected', 'Test failed');
  console.log('✅ Test passed');
}
```

## 🐛 Dépannage des contributions

### L'app ne compile pas
```bash
# Clear cache complet
npm start -c

# Réinstallez les dépendances
rm -rf node_modules package-lock.json
npm install
```

### Les changements ne s'appliquent pas
```bash
# Reload complet
npm start -c
# Appuyez sur 'r' pour reloader
```

### Je viens de modifier le parser ICS
- Testez avec de vrais événements
- Vérifiez tous les types d'événements sont classifiés
- Testez avec dates bizarres

## 📚 Ressources

### Documentation officielle
- [React Native Docs](https://reactnative.dev)
- [Expo Docs](https://docs.expo.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

### Outils
- [React Native Debugger](https://github.com/jhen0409/react-native-debugger)
- [Expo DevTools](https://docs.expo.dev/develop/development-builds/development-ui/)

## 🎨 Conventions de style

### Composants

```typescript
export default function MyComponent({ prop1, prop2 }: MyComponentProps) {
  // Hooks
  const [state, setState] = useState();
  const { data } = useContext();

  // Effects
  useEffect(() => {
    // ...
  }, []);

  // Handlers
  const handlePress = () => {
    // ...
  };

  // Render
  return (
    <View style={styles.container}>
      {/* ... */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

### Utilitaires

```typescript
/**
 * Fonction bien documentée
 * @param input - Description du paramètre
 * @returns Description du retour
 */
export function myUtility(input: string): boolean {
  // ...
  return result;
}
```

## ✅ Checklist avant de soumettre

- [ ] Code formaté correctement
- [ ] Pas de `console.log` ou `debugger`
- [ ] Types TypeScript corrects
- [ ] Testé sur appareil réel ou émulateur
- [ ] Pas de warning React Native
- [ ] Commentaires clairs si code complexe
- [ ] Commit message descriptif

## 🤝 Code review

Lors d'une review, nous vérifions:
- ✅ Respect des standards
- ✅ Pas de régressions
- ✅ Performance
- ✅ Accessibilité
- ✅ Documentation

## 📞 Questions?

Consultez:
1. Les fichiers existants pour les patterns
2. La documentation (INDEX.md)
3. Les issues GitHub si elles existent

---

**Merci de contribuer!** 🙌

Vos contributions améliorent l'application pour tout le monde!
