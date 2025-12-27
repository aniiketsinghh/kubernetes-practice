import express from "express"

const app = express()

const PORT=3000

app.get("/", (req, res) => {
    res.json({
        message: "Hello World",
        service: "hello-node",
        pod: "unknown",
        date: new Date().toISOString()
    })
})

app.get("/readyz", (req, res) => res.status(200).send("ready"))

app.get("/healthz", (req, res) => res.status(200).send("ok"))


app.listen(PORT, () => {
    console.log("Server listening on port "+PORT)
})