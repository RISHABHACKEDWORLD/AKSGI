const express = require('express');
const app = express();

// Serve the static site in the `aksgi` folder
app.use(express.static('aksgi'));

app.get('/nav-items', (req, res) => {
  res.json([
    { name: "Founder's Note", href: "#founder-note" },
    { name: "Campuses", href: "#campuses" },
    { name: "Contact Us", href: "#contact-us" }
  ]);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Backend running on port ${port}`));
