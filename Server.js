const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/contact", (req, res) => {

    console.log("Name:", req.body.name);
    console.log("Email:", req.body.email);
    console.log("Message:", req.body.message);

    res.send("Form Submitted Successfully!");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});