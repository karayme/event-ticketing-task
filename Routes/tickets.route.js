import express from "express"
import {
    getAllTickets,
    getOneTicketById,
    addNewTicket,
    updateTicketById,
    deleteTicket

} from "../Controllers/ticketsController.js"

const route = express.Router()

route.get("/allTickets", getAllTickets)
route.get("/:id", getOneTicketById)
route.post("/addNewTicket", addNewTicket)
route.put("/updateTicket/:id", updateTicketById)
route.delete("/deleteTicket/:id", deleteTicket)

export default route