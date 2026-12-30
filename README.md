# Someday

A bucket list that feels like browsing a boutique. Plain HTML, CSS and JavaScript, with no build step.

Open `index.html`, or host the folder on any static host. Lists are saved in the visitor's own browser. Signing in with Google also keeps a private copy in Firestore, using the settings in `firebase-config.js` and the rules in `firestore.rules`.

`cloud.js` is built from `source/cloud-src.js` with esbuild and the `firebase` package.
