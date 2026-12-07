//import http
const { error } = require('console');
const http = require('http');

//port num
const PORT = 8081;

const toDoList = ["aakansha", "oracle", "devloper"];


//Createserver
const app = http.createServer((req, res)=> {
    //console.log(req.url, method.url, res.url)

    const {method, url} = req;
    // console.log(method, url)
    if(url.toLowerCase() === '/todos'){
        if(method === "GET"){
            res.writeHead(200, {"Content-Type": "text/html"})
            res.write(toDoList.toString());
        }else if(method === "POST"){
            let body = '';
            req.on('error', (err) => {
                console.log(err);
                
            }).on('data',(chunk)=>{
              body += chunk;
            //   console.log("chunk", chunk)  
            }).on('end', ()=>{
                body = JSON.parse(body)
                // console.log(body)
                let newTodo = toDoList
                newTodo.push(body.item)
            })
        }else if(method === "DELETE"){
             let body = '';
            req.on('error', (err) => {
                console.log(err);
                
                
            }).on('data',(chunk)=>{
              body += chunk;
            //   console.log("chunk", chunk)  
            }).on('end', ()=>{
                body = JSON.parse(body)
                // console.log(body)
                // let newTodo = toDoList
                // const index = toDoList.indexOf(body.item);
                // if (index > -1) {
                //     toDoList.splice(index, 1)
                // }
                let deleteThis = body.item;
                for(let i = 0; i < toDoList.length; i++) {
                    if(toDoList[i] === deleteThis){
                        toDoList.splice(i, 1);
                        break;
                    }
                }
                // newTodo.push(body.item)
                
        });
        
    }
        else{
            res.writeHead(501)
        
    }
    }else{
       res.writeHead(404, {"Content-Type": "text/plain"});
        res.write("Page Not Found");
    }
    res.end();
}).listen(PORT, ()=>{
    console.log(`TO DO LIST APPLICATION Server got started over here http://localhost:${PORT}`);
    
});

