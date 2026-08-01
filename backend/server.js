require('dotenv').config();
const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');

const app = express();


mongoose.connect('mongodb://vtu29786_db_user:Ravi1234@ac-tujz0v6-shard-00-00.h7mkzej.mongodb.net:27017,ac-tujz0v6-shard-00-01.h7mkzej.mongodb.net:27017,ac-tujz0v6-shard-00-02.h7mkzej.mongodb.net:27017/studentDB?ssl=true&replicaSet=atlas-utx14s-shard-0&authSource=admin&retryWrites=true&w=majority')
.then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));
app.use(cors());
app.use(express.json());

// In-memory student storage
const studentSchema = new mongoose.Schema({
  name: String,
  roll: String
});

const Student = mongoose.model('Student', studentSchema);

app.get('/', (req, res) => {
  res.send('Backend is running');
});

// Get all students
app.get('/students', async (req, res) => {
  const students = await Student.find();
  res.json(students);
});
// Add a student
// Add a student
app.post('/students', async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json({ message: 'Student added' });
});
// Delete student by index
// Delete student by ID
app.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student deleted' });
});
// Update student by index
// Update student by ID
app.put('/students/:id', async (req, res) => {
  await Student.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: 'Student updated' });
});
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});