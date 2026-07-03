const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the static site in the `aksgi` folder
app.use(express.static('aksgi'));

app.get('/nav-items', (req, res) => {
  res.json([
    { name: "Home", href: "/index.html" },
    { name: "About", href: "/about.html" },
    { name: "Admissions", href: "/apply.html" },
    { name: "Academics", href: "/programs.html" },
    { name: "Research", href: "/science.html" },
    { name: "Student Life", href: "/galleries.html" },
    { name: "Careers", href: "/careers.html" },
    { name: "Apply", href: "/apply.html" }
  ]);
});

// Simple contact form endpoint — saves submissions to `aksgi/data/contacts.json`
app.post('/contact', async (req, res) => {
  try {
    const dataDir = path.join(__dirname, 'aksgi', 'data');
    await fs.mkdir(dataDir, { recursive: true });
    const file = path.join(dataDir, 'contacts.json');

    const submission = {
      name: req.body.name || req.body.fullName || '',
      email: req.body.email || '',
      message: req.body.message || req.body.msg || '',
      submittedAt: new Date().toISOString()
    };

    // Read existing submissions, append, and write back
    let arr = [];
    try {
      const contents = await fs.readFile(file, 'utf8');
      arr = JSON.parse(contents || '[]');
    } catch (err) {
      // file may not exist or be invalid — start with empty array
      arr = [];
    }
    arr.push(submission);
    await fs.writeFile(file, JSON.stringify(arr, null, 2), 'utf8');

    res.json({ ok: true, saved: true });
  } catch (err) {
    console.error('Failed to save contact submission', err);
    res.status(500).json({ ok: false, error: 'Failed to save submission' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Backend running on port ${port}`));
