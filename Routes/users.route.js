import express from 'express';

import {
    getAllUser, 
    getoneUser, 
    addNewUser, 
    updateUserById, 
    deleteUser
} from "../Controllers/usersController.js";

const route = express.Router();

route.get("/allUsers" ,getAllUser);
route.get("/:id" ,getoneUser);
route.post("/addNewUser", addNewUser);
route.put("/updateUser/:id", updateUserById);
route.delete("/deleteUser/:id", deleteUser);


export default route;
