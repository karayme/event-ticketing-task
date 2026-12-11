import express from 'express';
import chalk from 'chalk';

import db from './Db/db.js';

import usersRoutes from "./Routes/users.route.js"

//console.log(db)

const events = express();

events.use(express.json()); //inbuilt method that helps express to use date that recieved from the front end

events.use("/users", usersRoutes)




events.listen(3001, () => {
    console.log(chalk.green(`server running on http://localhost:3001`))
});