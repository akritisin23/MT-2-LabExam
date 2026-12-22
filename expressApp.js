import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());
app.get('/', (req, res) => {
    res.status(200).send(`
        <h1>Welcome to College Fest!</h1>
        <p>Register for exciting events.</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});