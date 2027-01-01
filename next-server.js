const http = require("node:http");
const next = require("next");

const dev = process.argv.includes("--dev");
const port = Number(process.env.PORT) || 3000;
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = http.createServer((request, response) => {
    request.headers = Object.assign({}, request.headers);
    handle(request, response);
  });

  server.listen(port, () => {
    console.log(`Karachi Mart Shop running on http://localhost:${port}`);
  });
}).catch((error) => {
  console.error("Could not start the Next.js server.", error);
  process.exitCode = 1;
});
