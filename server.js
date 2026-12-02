const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});


app.post('/api/contact', (req, res) => {

    const donnees = req.body;

    console.log('Données reçues :', donnees);

    res.send(`
        <h1>Formulaire reçu avec succès !</h1>
        <pre>${JSON.stringify(donnees, null, 4)}</pre>
        <a href="/">Retour au formulaire</a>
    `);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});