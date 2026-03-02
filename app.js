const express = require('express')
const bodyParser = require("body-parser")
const mongoClient = require("mongodb").MongoClient
const mongodb = require("./db/connect")
const professionalRoute = require("./routes/professional")

const port = process.env.PORT || 8080
const app = express();

app.use(bodyParser.json())

app.use((req, res, next) => {
        res.setHeader("Access-Control-Allow-Origin", "*");
        next();
})

app.use('/professional', professionalRoute);

mongodb.initDb((err, mongodb) => {
    if (err) {
        console.log(err)
    } else {
        app.listen(port)
        console.log(`Connected to DB and listening on ${port}`)
    }
})
// app.listen(8080)