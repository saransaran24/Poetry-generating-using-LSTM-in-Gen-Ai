const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", (req, res) => {
    const seed = req.body.seed || "";
    const lines = [
        "the moon whispers softly",
        "stars glow in silent skies",
        "dreams drift through time",
        "night sings lullabies"
    ];
    let poem = seed + "\n";
    for (let i = 0; i < 4; i++) {
        poem += lines[Math.floor(Math.random() * lines.length)] + "\n";
    }
    res.json({ poem });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
