const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    res.send('hello world')
});

app.listen(3000,()=>{
    console.log('your server is runing on port 3000 and lochal host 127.0.0.1');
});