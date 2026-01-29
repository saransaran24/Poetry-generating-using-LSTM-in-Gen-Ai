function generatePoem() {
    const seed = document.getElementById("seedText").value;
    fetch("http://localhost:5000/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seed })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("output").innerText = data.poem;
    });
}
