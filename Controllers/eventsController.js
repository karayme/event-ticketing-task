import  express from "express"

import db from '../Db/db.js';


const events = db.events

export const getAllEvents = (req, res) => {
    return res.json(events);
};

 export const getOneEvents  = (req, res) => {
    const { id } = req.params;
    const event = events.find((e) => e.id === Number(id))
    if(!event){
        return res.status(404).json({error: "event not found"});
    }
    return res.json(events)
};

export const addNewEvent = (req, res) => {
    const {title, venue, date, price, capacity} = req.body;
    if(!title || !venue || !date || !price || !capacity){
        return res.status(404).json({error: "all fields are required"})
    };

    const newEvent ={
        id: events.length + 1,
        title,
        venue,
        date,
        price,
        capacity
    };

    events.push(newEvent);
    return res.status(201).json(events)
};

export const updateEventsById = (req, res) =>{
    const { id } = req.params;
    const event = events.id((e) => e.id === Number(id))
    if(!event){
        return res.status(404).json({error: "event not found"})
    }

    const {title, venue, date, price, capacity} = req.body;

    event.title = title;
    event.venue = venue;
    event.date = date;
    event.price = price;
    event.capacity = capacity;

    return res.json(events)

};

export const deleteEventById = (req, res) => {
    const { id } = req.params;
    const eventindex = events.findindex((e) => e.id === Number(id))
    if(!eventindex){
        return res.status(404).json({error: "event does not exist"})
    }

    const deletedEvent = events.splice(eventindex, 1)

    return res.json({
        message: "event deleted successfully",
        events: deletedEvent[0]
    })

}


 
