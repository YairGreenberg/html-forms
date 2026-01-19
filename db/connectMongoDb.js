// import 'dotenv/config'
// import { MongoClient } from "mongodb";

// const MONGODB_URL = "mongodb+srv://yair290899_db_user:<db_password>@cluster0.elonofy.mongodb.net"
// const mongoDb_NAME = "student"


// async function connecdMongoDb() {
//   try {
//     const client = new MongoClient(MONGODB_URL);
//     await client.connect();
//     const db = client.db(mongoDb_NAME);
//     console.log("connect mongoDb successfully");
//     return db;
//   } catch (error) {
//     console.error(`Error coonected to mongoDb: ${error}`);
//   }
// }

// const dataBaseMDB = await connecdMongoDb()
// export default dataBaseMDB;

import { MongoClient } from "mongodb";
import "dotenv/config";

const mongoBdURL = "mongodb+srv://yair290899_db_user:DEg3GZnHkBoIBkOa@cluster0.elonofy.mongodb.net/"
const dbName = "student"


async function connectMongoDB() {
  try {
    const client = new MongoClient(mongoBdURL);
    await client.connect();
    const db = client.db(dbName);
    console.log("connect mongoDB sucsses");
    return db;
  } catch (err) {
    console.error(err);
  }
}

export const mongoDB = await connectMongoDB()
// console.log(mongoDB);
