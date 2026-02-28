import prisma from "../prisma/prisma.js"



export async function list(req, res) {
  try {
    // console.log('req,user', req.user)
    const user = await prisma.user.findMany({})
    res.send(user)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Server Error" })
  }
}

export async function update(req, res) {
  try {
    const { id } = req.params
    const { email } = req.body
    const update = await prisma.user.update({
      where: {
        id: Number(id)
      },
      data: {
        email: email
      }
    })
    // console.log(update)
    res.status(200).json({ message : "Updated Success !!!"})
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Server Error" })
  }
}


export async function remove(req, res) {
  try {
    const { id } = req.params
    const remove = await prisma.user.delete({
      where: {
        id: Number(id)
      }
    })
    res.status(200).json({ message: "Deleted Success !!!!" })
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Server Error" })
  }
}