const express = require("express")
const { MongoClient, ServerApiVersion } = require('mongodb');

const app = express()
const cors = require("cors")
const port = process.env.PORT || 3000;


require('dotenv').config()
app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("hello from mango server")
})



// const uri = "mongodb+srv://<db_username>:<db_password>@radin.tmvo1ms.mongodb.net/?retryWrites=true&w=majority&appName=Radin";
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@radin.tmvo1ms.mongodb.net/?retryWrites=true&w=majority&appName=Radin`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {

        // await client.connect();

        // await client.db("admin").command({ ping: 1 });

        const database = client.db("plant_care").collection("plant_data_collection");
        const users = client.db("users_collection").collection("user_collection_data");

        app.post("/users",async(req,res)=>{
            const data = req.body;
            const result = await users.insertOne(data)
            res.send(result)
        })
        app.get("/users",async(req,res)=>{
            const result = await users.find().toArray();
            res.send(result)
        })
        app.post("/plants", async (req, res) => {
            const data = req.body;
            // console.log(data)
            const result = await  database.insertOne(data)
            res.send(result)
        })
        app.get("/plants",async(req,res)=>{
            const result = await database.find().toArray();
            res.send(result)
        })


    } finally {


    }
}
run().catch(console.dir);








// console.log()
// console.log()
app.listen(port, () => {
    console.log(`Mango sever is running on ${port}`)
})
