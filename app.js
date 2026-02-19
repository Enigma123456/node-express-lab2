const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/team', (req, res) => {
    const members = [
        { name: 'Назар'},
        { name: 'Дмитро'},
        { name: 'Аліна'}
    ];
    res.render('team', { students: members });
});

app.listen(3000, () => {
    console.log('Працює за посиланням: http://localhost:3000');
});