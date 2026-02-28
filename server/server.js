import bodyParser from 'body-parser'
import express from 'express'
import morgan from 'morgan'
import cors from 'cors'

import { readdirSync } from 'fs'
// ไม่ต้อง import ไฟล์ router บ่อยๆให้ readdirSync ไปเรียกมาใช้งานให้

// import authRouter from './routers/auth.js'
// import userRouter from './routers/user.js'

const app = express()
const PORT = 5000

app.use(morgan('dev'))
app.use(bodyParser.json())
app.use(cors())

// app.use('/api', authRouter)
// app.use('/api', userRouter)

const loadRouters = async ()=> {
  const files = readdirSync('./routers')
  for(const file of files){
    const route = await import(`./routers/${file}`)
    app.use('/api', route.default)
  }
}

loadRouters().then(()=>{
  app.listen(PORT, () => {
    console.log(`Start Server : http://localhost:${PORT}`)
  })
})