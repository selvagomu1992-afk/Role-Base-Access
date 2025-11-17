import express from 'express'
import 'dotenv/config'
import connectDB from './Config/ConnectDB.js'



const app = express()
const PORT = process.env.PORT || 4000
connectDB()

app.use(express.json())



app.get('/', (req, res) => res.send('Hai Selva'))
app.listen(PORT, () => console.log(`server Runing This Port ${PORT}`))