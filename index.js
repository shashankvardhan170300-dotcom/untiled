const exp = require("express");
const app = exp();
const ExpressErr = require("./New.js");
app.listen(8080,(req,res)=>{
    console.log("App is listening ");
});
let check = (req,res,next)=>{
    let {token} = req.query;
    console.log(token);
    if(token == "giveaccess") {
        return next();
    }
    
    res.send("acess denied");
    
    
};
app.get("/",(req,res)=>{
    abcd = abcd;
    res.send("jjj");
});
app.get("/error",(req,res)=>{
    throw new ExpressErr(500,"Some random error");
});

app.get("/random",check,(req,res)=>{
    res.send("random is workimg");
});
app.use((req,res,next)=>{
    res.send("page not found!!!");
   
});
app.use((err,req,res,next)=>{
    let {status,message} = err;
   res.status(status).send(message);
});


