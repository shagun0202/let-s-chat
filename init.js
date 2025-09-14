//initialize database

const mongoose = require("mongoose");
const  Chat = require("./models/chat.js");//creating our model


main()
.then(()=>{
    console.log("connection successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
};

let Chats= [
    {
    from: "neha",
    to:"priya",
    msg:"send me your exam sheets",
    created_at: new Date(),
},{
 from: "ayush",
    to:"shagun",
    msg:"chocolte khaega",
    created_at: new Date(),

},
{
 from: "shagun",
    to:"palak",
    msg:"momos le aana",
    created_at: new Date(),

},{
 from: "shagun",
    to:"mumma",
    msg:"golgappa khane chalte h",
    created_at: new Date(),

}
];

Chat.insertMany(Chats);
