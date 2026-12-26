const express = require('express')

const app = express();

app.use("/test",(req,res)=>{
    res.send('test-- ' + req.url);
    console.log('Hello from the user request URL:')
})

app.use('/hello',(req,res)=>{
    res.send('malli from the user request URL: ' + req.url);
})

app.listen(3000,()=>{
    console.log('Server is successfully running on port 8888');
});