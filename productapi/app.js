const express = require('express');
const app = express();

require('dotenv').config();

//set database configuration
const dbconfig = require('./dbconfig/dbconfig');
dbconfig.dbconnect();

//convert data to json
app.use(express.json());

//mount the routes
const prdroute = require('./routes/productroute');
app.use('/api/v1', prdroute);

//start the express server
const port = process.env.port;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})

