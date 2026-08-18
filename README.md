Task Manager :

A simple fullstack task management app built for the practical exam.

It uses React and Vite for the frontend, Express for the backend, and PostgreSQL for storing tasks.

Features :

* Add a task
* Mark a task as completed or incomplete
* Edit a task
* Delete a task
* Search tasks by title
* Filter tasks by All, Incomplete, or Completed
* Search and filter can be used together

Tech Stack :

* React
* Vite
* Node.js
* Express
* PostgreSQL

SETUP

DATABASE

Make sure PostgreSQL is installed and running.

Create the tasks table using the schema file:

bash
psql -U postgres -d postgres -f server/schema.sql


You can also open `server/schema.sql` in pgAdmin and run it there.

BACKEND

Go to the server folder:

bash
cd server
npm install

Create a `.env` file using `.env.example` as a guide and update the database settings if needed.

Start the server:

bash
npm run dev


The backend runs on:

http://localhost:5000

FRONTEND :

Open another terminal:

bash
cd client
npm install
npm run dev

The frontend runs on:

text
http://localhost:5173

The frontend sends API requests to the Express server through the `/api` path.

## API

 Method  Endpoint        Description    
 GET     /api/tasks      Get tasks     
 POST    /api/tasks      Add a task    
 PUT     /api/tasks/:id  Update a task 
 DELETE  /api/tasks/:id  Delete a task 

For GET requests, you can use:

text
/api/tasks?search=example&status=completed

The available status values are:

all
incomplete
completed

PROJECT STRUCTURE

text
server/
  index.js
  db.js
  schema.sql
  .env.example

client/
  src/
    App.jsx
    api.js
    components/
      TaskForm.jsx
      TaskList.jsx
      TaskItem.jsx
      SearchBar.jsx
      StatusFilter.jsx

NOTES :
The backend handles the database operations and the frontend communicates with it through the API.

The task title is required. The backend also validates the request data before saving changes to the database.

Search and filtering are handled by the backend. After adding, editing, or deleting a task, the frontend gets the updated task list again.
