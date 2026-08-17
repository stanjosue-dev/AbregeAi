const express = require('express');
const cors = require('cors');
require('dotenv').config();
const rateLimit = require('express-rate-limit');

const app = express();

app.set('trust proxy', 1);

const allowedOrigins = [
    'chrome-extension://gajblfjpihgdlmodooglmbclcdieenof', // local id
    'chrome-extension://okhmcjapmhjcjakpjlkdoahhjmeoflmi' // official id
];

app.use(cors({
    origin: allowedOrigins,
    optionsSuccessStatus: 200,
}));

app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin && !allowedOrigins.includes(origin)) {
        return res.status(403).json({ error: "Accès interdit : Origine non autorisée." });
    }
    if (!origin) {
        return res.status(403).json({ error: "Accès interdit : Les requêtes directes ne sont pas autorisées." });
    }
    next();
});

app.use(express.json());


const apiLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000,
    max: 5,
    message: {
        error: "QUOTA_EXCEEDED",
        message: "Trop de requêtes détectées depuis cette adresse IP aujourd'hui."
    },
    standardHeaders: true,
    legacyHeaders: false,
});


app.post('/api/abrege', apiLimiter, async (req, res) => {
    const text = req.body.text ;
    const lang = req.body.lang === 'en' ? 'en' : 'fr';
    if (!text) {
    return res.status(400).json({ error: 'Champ "text" manquant dans le body.' });
    };

    // french & english prompts
    const prompts = {
      fr: `Agis comme un assistant de messagerie ultra-rapide. Résume le mail ci-dessous de manière brève et percutante.

Règles strictes :
1. Va directement à l'essentiel.
2. Structure la réponse uniquement avec des puces (bullet points).
3. Ne fais aucune introduction (pas de "Voici le résumé...").
4. Ne fais aucune conclusion.
5. Réponds uniquement en français.

Voici le mail à résumer :
${text}`,
      en: `Act as an ultra-fast email assistant. Summarize the email below briefly and to the point.

Strict rules:
1. Go straight to the point.
2. Structure the response only with bullet points.
3. No introduction (no "Here is the summary...").
4. No conclusion.
5. Respond only in English.

Here is the email to summarize:
${text}`,
    };

    const geminiBody = {
    contents: [{ parts: [{
            text: prompts[lang],
          }],
      }],
  };

    fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.API_KEY}`,{
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(geminiBody),
    })
    .then(resObj => resObj.json())
    .then(data => {
        res.json(data);
    })
    .catch(err => res.status(500).json({ error: err.message }));

});


const PORT = process.env.PORT || 3000 ;
app.listen(PORT, ()=>{
    console.log(`serveur démarré sur le port : ${PORT}`)
});
