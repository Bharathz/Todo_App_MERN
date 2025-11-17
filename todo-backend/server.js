//nodemon helps restarting server automatically

//Express
const express = require('express');

//mongoose for MongoDB connection (not used in this example but typically included)
const mongoose = require('mongoose');

//cors for handling cross-origin requests
const cors = require('cors');

//create an instance of express app
const app = express();

//middleware to parse JSON request body
app.use(express.json());
//middleware to enable CORS
app.use(cors());

//sample in memory storage for todo items
//let todos = [];

//connecting mongoose to a local MongoDB (not used in this example but typically included)
mongoose.connect('mongodb://localhost:27017/todoapp')
    .then(() => console.log('Connected to MongoDB')) 
    .catch(err => console.error('Could not connect to MongoDB', err));   

//creating schema
const todoSchema = new mongoose.Schema({
  title: {
    required: true,
    type: String
  },
  description: String
});

//creating model
const todoModel = mongoose.model('Todo', todoSchema);


//Create a todo item
//using async-await for handling asynchronous operations
app.post('/todos', async (req, res) => {
  //logic to create a todo item
  const {title,description} = req.body;
//   const newTodo ={
//     id:todos.length +1 ,
//     title,
//     description
// };
//   todos.push(newTodo);
//   console.log(todos);
try {
  const newTodo = new todoModel({title, description});
  await newTodo.save();
  res.status(201).json(newTodo);
} catch (error) {
  console.error('Error saving todo item', error);
  return res.status(500).json({error: 'Internal Server Error'});
}
})

//Get all Items

app.get('/todos', async(req, res) => {
  //logic to get all todo items
  try{
    const todos = await todoModel.find();
    res.json(todos);
  }catch(error){
    console.error('Error fetching todo items', error);
    return res.status(500).json({error: 'Internal Server Error'});
  }

})

//update a todo item
app.put('/todos/:id', async(req, res) => {
  //logic to update a todo item
  try{
  const id = req.params.id;
  const {title, description} = req.body;
  const updatedTodo = await todoModel.findByIdAndUpdate(
    id, 
    {title, description},
    {new: true} //to return the updated document
  )
  if(!updatedTodo){
    return res.status(404).json({error: 'Todo item not found'});
  }
    res.json(updatedTodo);
  }catch(error){
    console.error('Error updating todo item', error);
    return res.status(500).json({error: 'Internal Server Error'});
  }
})

//delete a todo item
app.delete('/todos/:id', async(req, res) => {
  //logic to delete a todo item
    try{ 
        const id = req.params.id;
        const deletedTodo = await todoModel.findByIdAndDelete(id);
        res.status(204).end();
    }catch(error){
        console.error('Error deleting todo item', error);
        return res.status(500).json({error: 'Internal Server Error'});
    }
})

//start the server
const port = 8000;

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
