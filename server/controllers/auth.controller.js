import { Role } from "@prisma/client"
import prisma from "../prisma/prisma.js"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'


//// REGISTER
export async function register(req, res) {
  try {
    const { email, password } = req.body
    // console.log(email, password)
    // Step 1 validate ตรวจสอบความถูกต้อง
    if (!email) {
      return res.status(400).json({
        message: 'Invalid Email'
      })
    }
    if (!password) {
      return res.status(400).json({
        message: 'Invalid Password'
      })
    }

    // Step 2 Check Email เช็คว่ามีในระบบแล้วหรือยัง 
    const checkUser = await prisma.user.findUnique({
      where: {
        email: email
      }
    })
    if (checkUser) {
      return res.status(409).json({
        message: 'Email already exits'
      })
    }

    // Step 3 Hash password เข้ารหัส ก่อนที่จะเอาไปลงฐานข้อมูล
    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(password, salt)

    // Step 4 Register create ข้อมูล
    const userData = {
      email: email,
      password: hashPassword
    }
    // console.log(userData)
    const newUser = await prisma.user.create({
      data: userData,
      select: {
        id: true,
        email: true
      }
    })
    res.json({
      message: "Register Success !!!!"
    })

  } catch (error) {
    console.log(error)
    res.send('Server Error').status(500)
  }
}



/// LOGIN
export async function login(req, res) {
  try {
    const { email, password } = req.body
    if (!email) {
      return res.status(400).json({ message: "Email is required" })
    }
    if (!password) {
      return res.status(400).json({ message: "Password is required" })
    }

    //Step 1 Check Email in db เช็คอีเมลล์ใน db ว่ามีแล้วหรือยัง
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      }
    })
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" })
    }

    //Step 2 Compare Password เปรียบเทียบพาสเวิร์ดว่าตรงหรือเปล่า
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch){
      return res.status(400).json({ message: "Password is not match" })
    }

    //Step 3 Create payload สร้างข้อมูล
    const payload = {
      user: {
        id : user.id ,
        email: user.email,
        role : user.role,
      }
    }

    //Step 4 Create Token  ส่ง Token ออกไปหน้าบ้าน
    const token = jwt.sign(payload, 'Kaika', {
      expiresIn: '1d'
    })
    // console.log(token)
    res.json({
      user : payload.user,
      token: token
    })
  } catch (error) {
    console.log(error)
    res.json({ message: "Server Error" }).status(500)
  }
  
}