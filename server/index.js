const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const POSTS_FILE = path.join(__dirname, 'data', 'posts.json');
const SUBSCRIBERS_FILE = path.join(__dirname, 'data', 'subscribers.json');

function loadPosts() {
  return JSON.parse(fs.readFileSync(POSTS_FILE, 'utf-8'));
}

function loadSubscribers() {
  if (!fs.existsSync(SUBSCRIBERS_FILE)) return [];
  return JSON.parse(fs.readFileSync(SUBSCRIBERS_FILE, 'utf-8'));
}

function saveSubscribers(list) {
  fs.writeFileSync(SUBSCRIBERS_FILE, JSON.stringify(list, null, 2));
}

// GET /api/posts — all posts, optional ?category=slug filter
app.get('/api/posts', (req, res) => {
  const CAT_MAP = {
    'learning-revolution': 'Learning Revolution',
    'careers': 'Careers',
    'reports-data': 'Reports & Data',
    'abroad': 'Abroad',
  };

  const posts = loadPosts();
  const { category } = req.query;

  if (category && category !== 'all' && CAT_MAP[category]) {
    return res.json(posts.filter(p => p.category === CAT_MAP[category]));
  }

  res.json(posts);
});

// GET /api/posts/:id — single post by id
app.get('/api/posts/:id', (req, res) => {
  const posts = loadPosts();
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  res.json(post);
});

// POST /api/newsletter — newsletter subscription
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email required' });
  }

  const subscribers = loadSubscribers();
  if (subscribers.includes(email)) {
    return res.status(409).json({ error: 'Already subscribed' });
  }

  subscribers.push(email);
  saveSubscribers(subscribers);

  console.log(`New subscriber: ${email} (total: ${subscribers.length})`);
  res.json({ success: true, message: 'Subscribed successfully!' });
});

app.listen(PORT, () => {
  console.log(`Education4GenZ API running at http://localhost:${PORT}`);
  console.log(`  GET  /api/posts`);
  console.log(`  GET  /api/posts/:id`);
  console.log(`  POST /api/newsletter`);
});
