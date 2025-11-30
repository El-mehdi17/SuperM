Voici les corrections complètes pour l'épreuve **EFM 2025 – Développement Front End – Variante 2** :

---

## **I – Partie Théorique (QCM)**

**1. REACT est un :**  
✅ **Bibliothèque Javascript**

**2. ReactJS couvre la :**  
✅ **Couche d’interface utilisateur (UI) dans une application**

**3. ReactJS utilise ___ pour augmenter les performances :**  
✅ **DOM virtuel**

**4. React est basé sur :**  
✅ **Les composants**

**5. Dans quel répertoire les composants de React JS sont-ils enregistrés ?**  
✅ **Dans js/components/**

---

## **II – Partie Pratique**

### **Exercice 1 : Gestion des employés**

#### **Question 1 : Composant `Coordonnees`**
```jsx
function Coordonnees() {
  return (
    <div>
      <h3>Vos coordonnées</h3>
      <label>Nom : <input type="text" name="nom" /></label><br/>
      <label>Prénom : <input type="text" name="prenom" /></label><br/>
      <label>Date de naissance : <input type="date" name="dateNaissance" /></label><br/>
      <label>Mail : <input type="email" name="email" /></label><br/>
      <label>Votre site : <input type="url" name="site" /></label><br/>
      <label>Code : <input type="text" name="code" /></label><br/>
      <label>Genre : 
        <input type="radio" name="genre" value="homme" /> Homme
        <input type="radio" name="genre" value="femme" /> Femme
      </label><br/>
      <label>Pays : 
        <select name="pays">
          <option>Maroc</option>
          <option>France</option>
          <option>Autres</option>
        </select>
      </label>
    </div>
  );
}
```

#### **Question 2 : Composant `Formations`**
```jsx
function Formations() {
  return (
    <div>
      <h3>Vos formations</h3>
      <label><input type="checkbox" name="formation" value="HTML5" /> Formation en HTML5</label><br/>
      <label><input type="checkbox" name="formation" value="CSS3" /> Formation en CSS3</label><br/>
      <label><input type="checkbox" name="formation" value="JS" /> Formation en JS</label>
    </div>
  );
}
```

#### **Question 3 : Composant `EnvoyerPhoto`**
```jsx
function EnvoyerPhoto() {
  return (
    <div>
      <h3>Envoyez nous votre photo</h3>
      <input type="file" name="photo" />
      <button>Effacer</button>
      <button>Envoyer</button>
    </div>
  );
}
```

#### **Question 4 : Composant `App`**
```jsx
function App() {
  return (
    <div>
      <Coordonnees />
      <Formations />
      <EnvoyerPhoto />
    </div>
  );
}
```

#### **Question 5 : Ajout du bouton et affichage récapitulatif**
```jsx
import { useState } from 'react';

function App() {
  const [recap, setRecap] = useState({ nom: '', prenom: '', email: '', formations: [] });

  const handleAjouter = () => {
    const nom = document.querySelector('input[name="nom"]').value;
    const prenom = document.querySelector('input[name="prenom"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const formations = Array.from(document.querySelectorAll('input[name="formation"]:checked'))
      .map(cb => cb.value);

    setRecap({ nom, prenom, email, formations });
  };

  return (
    <div>
      <Coordonnees />
      <Formations />
      <EnvoyerPhoto />
      <button onClick={handleAjouter}>Ajouter</button>

      {recap.nom && (
        <div>
          <h3>Récapitulatif</h3>
          <p>Nom : {recap.nom}</p>
          <p>Prénom : {recap.prenom}</p>
          <p>Email : {recap.email}</p>
          <p>Formations : {recap.formations.join(', ')}</p>
        </div>
      )}
    </div>
  );
}
```

---

### **Exercice 2 : Gestion des notes avec Redux**

#### **Question 1 : Store Redux**
```js
// store.js
import { createStore } from 'redux';

const initialState = {
  notes: []
};

function notesReducer(state = initialState, action) {
  switch (action.type) {
    case 'AJOUTER_NOTE':
      return { ...state, notes: [...state.notes, action.payload] };
    default:
      return state;
  }
}

const store = createStore(notesReducer);
export default store;
```

#### **Question 2 : Composant `AjoutNote`**
```jsx
import { useDispatch } from 'react-redux';

function AjoutNote() {
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nom = e.target.nom.value;
    const detail = e.target.detail.value;
    const date = new Date().toLocaleDateString();

    dispatch({
      type: 'AJOUTER_NOTE',
      payload: { nom, detail, date }
    });

    e.target.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Ajouter Note</h3>
      <label>Nom de la note : <input type="text" name="nom" required /></label><br/>
      <label>Détail note : <textarea name="detail" required></textarea></label><br/>
      <button type="submit">Ajouter</button>
    </form>
  );
}
```

#### **Question 3 : Composant `ListeNotes`**
```jsx
import { useSelector } from 'react-redux';

function ListeNotes() {
  const notes = useSelector(state => state.notes);

  return (
    <div>
      <h3>Liste des notes</h3>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            <strong>{note.nom}</strong> : {note.detail} (Prévu le {note.date})
          </li>
        ))}
      </ul>
    </div>
  );
}
```

#### **Question 4 : Composant `App`**
```jsx
import { Provider } from 'react-redux';
import store from './store';

function App() {
  return (
    <Provider store={store}>
      <div>
        <h1>Agenda des notes</h1>
        <AjoutNote />
        <ListeNotes />
      </div>
    </Provider>
  );
}

export default App;
```

---

Si tu veux, je peux aussi te fournir les versions complètes avec les imports et les hooks pour chaque exercice.