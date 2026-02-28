import jwt from 'jsonwebtoken'


export function auth(req, res, next) {
  try {
    const token = req.header("x-auth-token")
    // console.log('token', token)
    if (!token) {
      return res.status(401).json({
        message: "No token authorization denied !!!"
      })
    }

    const verifyToken = jwt.verify(token, "Kaika", (err, decode) => {
      if (err) {
        return res.status(401).json({ message: "Token is not invalid" })
      } else {
        console.log(decode)
        req.user = decode
        next()
      }
    })

  } catch (error) {
    console.log("Something wrong in middleware")
    res.status(500).json({ message: "Server Error" })
  }
}