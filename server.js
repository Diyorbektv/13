const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

app.get('/three.min.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'three', 'build', 'three.min.js'));
});

app.get('/RoomEnvironment.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'three', 'examples', 'js', 'environments', 'RoomEnvironment.js'));
});

app.get('/GLTFLoader.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'three', 'examples', 'js', 'loaders', 'GLTFLoader.js'));
});

app.get('/SkeletonUtils.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'three', 'examples', 'js', 'utils', 'SkeletonUtils.js'));
});

app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Index.html'));
});

app.use(express.static(__dirname));

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
