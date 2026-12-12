import express from "express"

import db from "../Db/db.js"

const tickets = db.tickets;

export const getAllTickets = (req, res) => {
    return res.json(tickets)
};

export const getOneTicketById = (req, res) => {
    const { id } = req.params
    const ticket = tickets.find((t) => t.id === Number(id))
    if(!ticket){
        return res.status(404).json({error: "ticket not found"});
    }
    
    return res.json(ticket)
}

export const addNewTicket = (req, res) => {
    const {userId, eventId, quantity, status} = req.body
    if(!userId || !eventId || !quantity || !status){
        return res.status(404).json({error: "all fields are required"})
    }

    const newTicket = {
        id: tickets.length + 1,
        userId,
        eventId,
        quantity,
        status: ["booked, cancelled"]
    }

    tickets.push(newTicket)

    return res.status(201).json(tickets)
}

export const updateTicketById = (req, res) => {
    const { id } = req.params
    const ticket = tickets.find((t) => t.id === Number(id))
    if(!ticket){
        return res.status(404).json({error: "invalid ticket"})
    }
    const {userId, eventId, quantity, status} = req.body
    ticket.userId = userId
    ticket.eventId = eventId
    ticket.quantity = quantity
    ticket.status = status

    return res.json(tickets)
}
 
export const deleteTicket = (req, res) => {
    const { id } = req.params
    const ticketIndex = tickets.findindex((t) => t.id === Number(id))

    const deletedTicket = tickets.splice(ticketIndex, 1)

    return res.json({
        message: "ticket deleted successfully",
        tickets: deleteTicket[0]
    })
}