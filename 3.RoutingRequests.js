//http import

const http = require('http');
const fs = require('fs');


//Creating a sever

const app = http.createServer((req, res) => {
//   if(req.url === '/'){
//     res.write(`<h1>Home/Default Page</h1>`)
//   }else if(req.url === '/products'){
//     res.write('<h1>Products Page</h1>')
//   }else if(req.url === '/about-us'){
//     res.write('<h1>About-Us Page</h1>')
//   }else if(req.url === '/aakansha'){
//     res.write('<h1>welcome to happy learning with aakansha</h1>')
//   }


if(req.url === '/form'){
   res.write('<h1>User Login Page</h1>');

res.write(`<form action='/submitted-data' method="POST">
    <label>UserName:</label>
    <input type='text' id='name' name='name' placeholder='Pls enter your username'/>
    <br></br>

    <label>Gender</label>
    <input type='radio' id='male' name='gender' value='male' />
    <label for='male'>Male</label>

    <input type='radio' id='female' name='gender' value='female' />
    <label for='female'>Female</label>

    <br></br>
    <button type='submit'>Submit</button>
</form>`);
            return res.end()
}else if(req.url=== '/redirected'){
    res.write('<h1>Redirected</>');
    return res.end()
}
else if(req.method==='POST' && req.url.toLowerCase() === '/submitted-data'){
    res.statusCode =302;
    fs.writeFileSync('user-data.txt', 'Aaknasha verma')
    res.setHeader()
}
//res.statusCode = 201;
return res.end()

res.write('<h1>No user input !!</h1>')
})
//PORT num

const PORT = 4000;

//server listen
app.listen(PORT, ()=>{
    console.log(`Our server is up and running on browser http://localhost:${PORT}`);
    
})