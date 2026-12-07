
//import http
const http = require('http');


//creating a server
const server = http.createServer((req, res) => {
    console.log(req.url, req.method, req.headers);
    



//res
//res.setHeader('Content-type', 'json')
res.setHeader('Content-type', 'text/html');
// res.write('<h1>hello world - aakansha</h1>');
res.write(`<html>
    <head>
        <title>NodeJs</title>
    </head>
    <body>
        <h2>heading</h2>
        <p>hey para</p>
    </body>
</html>

`)


});

//port num
const PORT = 4000;

//server listen
server.listen(PORT, ()=>{
    console.log(`Our server is up and running on browser http://localhost:${PORT}`);
    
});
