import express from "express";
import { mongoDB } from "../db/connectMongoDb.js";
import "dotenv/config";


const mongoDb_NAME = 'students';



const router = express()

router.post('/register',async (req,res)=>{
    
    
     try {
    const { fullname, Email, age, gender, Courses,termsAccepted} = req.body;
    if (!fullname|| !Email || !age || !gender || !Courses || !termsAccepted) {
      return res
        .status(401)
        .json({ error: "Unauthorized: Missing credentials" });
    }
    const date = new Date()
    const collection = await mongoDB.collection(mongoDb_NAME).insertOne({
        fullName:fullname,
        email:Email,
        age:age,
        gender:gender,
        course:Courses,
        termsAccepted:termsAccepted,
        createdAt:date
    })
    res.status(201).json({ id: collection.insertedId, fullname: fullname });
}catch(err){
    console.error(`Authentication error: ${err}`);
    res.status(500).json({ error: "Internal Server Error" })
}
})

router.get("/students", async (req, res) => {
    console.log("1235");
    
    try{

    
//   const username = req.headers["x-username"];
//   const password = req.headers["x-password"];
//   if (!username || !password) {
//     return res.status(401).json({ error: "Unauthorized: Missing credentials" });
//   }
  const collection = await mongoDB
    .collection(mongoDb_NAME)
    .find({})
    .toArray();

  return res
    .status(200)
    .json({
      username: collection,
      
    });
}catch(err){
    console.log(err);
    
}

});

export default router;