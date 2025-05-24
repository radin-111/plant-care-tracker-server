require('dotenv').config();
const express = require("express")
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express()
const cors = require("cors")
const port = process.env.PORT || 3000;



app.use(cors())
app.use(express.json())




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

        const database = client.db("plant_care").collection("plant_data_collection");
        const users = client.db("users_collection").collection("user_collection_data");

        app.post("/users", async (req, res) => {
            const data = req.body;
            const result = await users.insertOne(data)
            res.send(result)
        })
        app.put("/update/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const updatedPlant = req.body;
            const options = { upsert: true };
            const updatedDoc = {
                $set: updatedPlant
            }
            const result = await database.updateOne(query, updatedDoc, options);

            res.send(result);
        })
        app.delete("/plants/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await database.deleteOne(query)
            res.send(result)
        })
        app.get("/users", async (req, res) => {
            const result = await users.find().toArray();
            res.send(result)
        })
        app.post("/plants", async (req, res) => {
            const data = req.body;
            // console.log(data)
            const result = await database.insertOne(data)
            res.send(result)
        })
        app.get("/plants", async (req, res) => {
            const result = await database.find().toArray();
            res.send(result)
        })


    } finally {


    }
}
run().catch(console.dir);




app.get("/", (req, res) => {
    res.send("We are taking care of plants.......")
})





// console.log()
// console.log()
app.listen(port, () => {
    console.log(`Mango sever is running on ${port}`)
})
