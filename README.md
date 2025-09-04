# B2 CRUD
Snippet Manager
A simple CRUD based snippet management application built with Node.js, Express, and MongoDB. Users can register, log in, create, edit, and delete their own snippets. Anonymous users can only view snippets created by others. 

Start off by cloning the repo. Use the following in the terminal:

1. git clone git@gitlab.lnu.se:1dv528/student/ks223rz/b2-crud.git

2. cd b2-crud

3. Install the dev tools and linters: https://gitlab.lnu.se/1dv528/course-content/html-css-javascript-dev-tools 

4. Create the .env file for access to the database. Looks like this: 
MONGO_URI=<your-mongodb-connection-string>
SESSION_SECRET=<your-secret-key>

5. Use: "npm start" in the terminal to start the application.

Features include:
Register and Log in (with password encryption)
Create, Edit, and Delete Snippets
View Snippets (Anonymous users can only view)
Flash Messages for User Feedback
Session based Authentication
HTTP Status Codes (403, 404, 500)
