import express from 'express';

import {
    getAllEvents,
    getOneEvents, 
    addNewEvent, 
    updateEventsById, 
    deleteEventById

} from "../Controllers/eventsController.js"

const route = express.Router();

route.get("/allEvents", getAllEvents);
route.get("/:id", getOneEvents);
route.post("/addNewEvent", addNewEvent);
route.put("/updateEvents/:id", updateEventsById);
route.delete("/deleteEvent/:id", deleteEventById);

export default route;