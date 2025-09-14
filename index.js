//Basic set up
const express= require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const  Chat = require("./models/chat.js");//creating our model
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");




app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({ extended:true }));
app.use(methodOverride("_method"));


main()
.then(()=>{
    console.log("connection successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');

}//bsu

//index route 
app.get("/chats", async(req,res)=>{
  try{
     let chats= await Chat.find();
    console.log(chats);
    res.render("index.ejs",{chats});

  } catch(err){
    next(err);
  }
  });
   
//index route
//bsu
app.get("/",(req,res)=>{
    res.send("root is working");
});
//bsu

//New Route.
app.get("/chats/new" , (req,res)=>{
     throw new ExpressError(404,"Page not Found");
      res.render("new.ejs");

});

//CREATE ROUTE
app.post("/chats",(req,res) => {
  try{
      let {from ,to ,msg } = req.body;
      let newChat= new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
      });
      newChat.save().then((res) => {
        console.log("chat was saved");
      }).catch((err) => {
        console.log(err);
      });
      res.redirect("/chats");
    } catch (err){
      next(err);
    }
      


});
//NEW - Show Route
app.get("/chats/:id",async(req,res,next)=>{
  try {
     let { id } = req.params;
  let  chat= await Chat.findById(id);
  if(!chat){
     next (new ExpressError(404,"Chat not found"));

  }


  res.render("edit.ejs",{ chat });

  } catch (err) {
    next(err);
  }
  

});


//Edit route
app.get("/chats/:id/edit", async (req,res) =>{
  try {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    console.log(chat);
  
  
     res.render("edit.ejs" , { chat });
  } catch (err) {
    next(err);
  }

  
});

//Update route
app.put("/chats/:id", async (req,res) => {
  try {
  let { id }= req.params;
  let { msg: newMsg } = req.body;
  console.log(newMsg);
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { msg: newMsg },
    {
      runValidators:true, new: true
    });
   

  console.log(updatedChat);
  res.redirect("/chats");
  } catch(err){
    next(err);
  }
  

});

//Destroy route

app.delete("/chats/:id", async (req,res) => {
  try{
     let { id }= req.params;
  let deletedCht = await Chat.findByIdAndDelete(id);
  console.log(deletedCht);

  res.redirect("/chats");
  } catch(err){
    next(err);
  }
 

});

//Error Handling Middleware
app.use((err,req,res,next)=>{
    let { status = 500 , message = "Some Error Occurred" } = err;
    res.status(status).send(message);

});




//bsu
app.listen(8080,()=>{
     console.log("server is listening on port 8080");
});

///bsu