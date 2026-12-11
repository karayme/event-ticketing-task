import express from 'express';

import db from '../Db/db.js';

const users = db.users


//getting all users
export const getAllUser = (req, res) => {
   return res.json(users);
}

//geting one user by id
export const getoneUser = (req, res) => {
    const { id } = req.params
    
    const user = users.find((u) => u.id === Number(id))
    if(!user){
        return res.status(404).json({error: "invalid user"})
    }

    return res.json(user)

}

//adding a user
export const addNewUser = (req, res) =>{
    const {name, email} = req.body;

    if(!name || !email){
        return res.status(404).json({error: "all fields are required"})
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    }
     
    users.push(newUser)
    
    return res.status(201).json(users)

}

//updating a user by id
export const updateUserById = (req, res) => {
    const { id } = req.params
    const user = users.find((u) => u.id === Number(id))
    
    const {name, email} = req.body;

    user.name = name
    user.email = email

    return res.json(users)

}

//deleting a user
export const deleteUser = (req, res) => {
    const {id} = req.params
    const userIndex = users.findIndex((u) => u.id=== Number(id))
    if(!userIndex){
        return res.status(404).json({error: "user not found"})
    }

    const deletedUser = users.splice(userIndex, 1)
    
    return res.json({
        message: "user deleted successfully",
        users: deletedUser[0]
    })
}


