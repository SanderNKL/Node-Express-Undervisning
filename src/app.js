import express from "express"

import userRouter from "./routes/userRouter.js"


const app = express();

// LEGGE INN JSON PARSIN (BODY)
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

app.use('/users', userRouter)

// Vårt aller første ENDEPUNKT!
app.get('/', (req, res) => {
    res.send("Hello world!")
})

export default app;


/*
Dagens plan:
- Laste ned Postman Applikasjonen
- Vi skal lage et SCRIPT (package.json)
- CRUD: Create, Read, Update, Delete
*/