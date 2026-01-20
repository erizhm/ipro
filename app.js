require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000; 
const router = require('./routes')
const errorHandler = require('./middlewares/errorHandler.js')

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(router);
app.use(errorHandler);


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});