import http from "http";

const port = 8000;

const users = [
    { id: 1, name: "Budi" },
    { id: 2, name: "Joko" },
    { id: 3, name: "Andi" },
];

const server = http.createServer((req, res) => {
    if (req.url === "/api" && req.method === "GET") {
        res.writeHead(200);
        res.write("Welcome to My API");
        res.end();
    } else if (req.url === "/users" && req.method === "GET") {
        res.writeHead(200);
        res.write(JSON.stringify(users));
        res.end();
    } else {
        res.writeHead(404);
        res.write("Not Found");
        res.end();
    }
});

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


