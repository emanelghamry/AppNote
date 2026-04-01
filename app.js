require("dotenv").config();
//بستخدمها عشان احط فيها كل حاجة سكيور زي البورت والسيكرت كي ووالداتا كونكشن
//configعشان. اقدر اوصل للداتا الي فيها
const express =require("express");
const app=express();
app.use(express.json()); 
const port=process.env.PORT||5000;
const mongoose=require("mongoose")
async function Dbconnectio(){
    try{
        await mongoose.connect(process.env.DB_URL);
   console.log(' DataBase Connected!');
    }
    catch(error)
    {
console.log(error);
    }
}
Dbconnectio();
app.listen(port,()=>{
console.log(`server runing in port 8000`)
})
