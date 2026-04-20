import jwt from 'jsonwebtoken'

const protect = async(req,res,next) =>{
    const token = req.cookies.token
    if(!token) return res.status(401).json({message:"Not logged in"})
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        req.user = decoded.id
        next()
    } catch (error) {
        console.log(error)
        return res.status(401).json({message:"invalid token"})
    }
}

export {protect}