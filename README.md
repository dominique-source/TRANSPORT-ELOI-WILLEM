# Transport E&W — V1
PWA mobile, calendrier hebdomadaire matin/soir, quatre états, notes indépendantes, duplication, PNG 1800×1040, partage natif si disponible. Mode local isolé par navigateur, sans compte. Aucun horaire réel n'est publié dans GitHub.

## Développement
Node 22 recommandé. npm install, npm test, npm run dev. npm run build.

## Firebase (projet dédié recommandé)
1. Créer un projet dédié dans Firebase Console, activer Firestore et Authentication → Email/Password.
2. Ajouter une application Web, copier les quatre paramètres publics de configuration dans les variables VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_APP_ID de Vercel (Production/Preview). En local, utiliser .env.local. Aucun compte de service, mot de passe ou clé admin dans GitHub.
3. Publier firestore.rules dans ce projet dédié via la console ou firebase deploy --only firestore:rules --project ID. **Ne pas remplacer les règles d'un projet existant partagé** : intégrer les deux matches spécifiques sans modifier ses autres règles, vérifier qu'aucune règle plus large n'autorise l'accès.
4. Dans Authentication, créer un compte par membre autorisé (courriel/mot de passe). Dans Firestore, créer transportMembers/{UID} pour chaque compte, avec active: true (booléen). Pour retirer l'accès, passer active à false. L'application n'autorise pas l'inscription autonome. Autoriser le domaine Vercel dans Firebase Authentication si nécessaire.
5. Redéployer Vercel. Vérifier qu'un utilisateur autorisé peut lire et modifier, qu'un second voit les changements, et qu'un compte non membre est refusé. Vérifier les règles avec l'émulateur avant usage familial.
6. Saisir la première semaine directement dans l'application privée. Les données du mode local ne sont pas transférées automatiquement vers Firebase.

## Installation
iPhone : Safari → Partager → Sur l'écran d'accueil. Android : Chrome → Installer / Ajouter à l'écran d'accueil. Export PNG et partage via l'API Web Share si prise en charge, téléchargement sinon. Les exports contiennent les notes : ne partager qu'avec les destinataires voulus. Le code est public, les données collaboratives sont privées après configuration et validation des règles.

## Invitations privées V1.1
Activer Anonymous dans Firebase Auth et publier les nouvelles firestore.rules. Ajouter admin: true (booléen) au document transportMembers/UID du propriétaire existant, sans retirer active: true. Aucun UID ni invitation réelle dans GitHub. L'administrateur crée les liens uniques, valides sept jours; la personne active son accès avec Firebase Auth anonyme. Le lot atomique lie l'invitation consommée au membre créé. Seul l'administrateur peut annuler un lien en attente ou révoquer un membre. Tester dans deux navigateurs et vérifier le refus du même lien, du lien révoqué et d'une écriture non autorisée. Les utilisateurs anonymes ne doivent pas se déconnecter; une nouvelle invitation peut être nécessaire si le navigateur et la PWA installée n'utilisent pas le même stockage. Installer, ouvrir la PWA puis coller le lien reçu si nécessaire. Ne pas activer le nettoyage automatique des comptes anonymes si la conservation est souhaitée.
