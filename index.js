import express from 'express';
import chalk from 'chalk';

import db from './Db/db.js';

import userConttollers from "./Controllers/usersController.js"

//console.log(db)

const events = express();

events.use("/users", userConttollers)

events.use(express.json()); //inbuilt method that helps express to use date that recieved from the front end


events.listen(3001, () => {
    console.log(chalk.green(`server running on http://localhost:3001`))
});