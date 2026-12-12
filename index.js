import express from 'express';
import chalk from 'chalk';

import db from './Db/db.js';

import usersRoutes from "./Routes/users.route.js"
import eventsRoutes from "./Routes/events.route.js"
import ticketsRoutes from "./Routes/tickets.route.js"

//console.log(db)

const api = express();

api.use(express.json()); //inbuilt method that helps express to use date that recieved from the front end
api.use("/users", usersRoutes);
api.use("/events", eventsRoutes);
api.use("/tickets", ticketsRoutes);




api.listen(3001, () => {
    console.log(chalk.green(`server running on http://localhost:3001`))
});