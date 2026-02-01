const { createServer } = require('http');
const next = require('next');

const port = process.env.PORT;
const dev = false;

const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
    createServer((req, res) => {
        handle(req, res);
    }).listen(port, () => {
        console.log(`Frontend running on port ${port}`);
    });
});
