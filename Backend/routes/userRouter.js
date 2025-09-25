import express from "express";
import addUser, { deleteUser, readUpdateUser, readUser, updateUser } from "../controllers/userControllers.js"


const userRouter = express.Router()


userRouter.post('/add-user', addUser)
userRouter.get("/read-data", readUser )
userRouter.get("/read/:id", readUpdateUser)
userRouter.delete("/delete/:id", deleteUser)
userRouter.post("/update/:id", updateUser)



export default userRouter;