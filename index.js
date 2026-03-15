import express from 'express';
import cors from 'cors';

const app = express();
// Adds headers: Access-Control-Allow-Origin: *
app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/dog/:id', (req, res) => {
    const p = req.params;
    console.log(p);

    const q = req.query;
    console.log(q);
    console.log(q.age);
    console.log(q.name);
    res.send({ sound: q.name });
});

app.get('/cat', (req, res) => {
    res.json({ sound: '야옹' });
});

app.get('/sound/:name', (req, res) => {
    const { name } = req.params;

    if (name === 'cat') {
        res.json({ sound: '야옹' });
    } else if (name === 'dog') {
        res.json({ sound: '멍멍' });
    } else if (name === 'pig') {
        res.json({ sound: '꿀꿀' });
    } else {
        res.json({ sound: '알수없음' });
    }
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
