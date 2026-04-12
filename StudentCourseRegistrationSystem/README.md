# Student Course Registration Management System using MongoDB

## Problem Statement
"Design and implement a MongoDB-based Student Course Registration Management System for a university. The system should store student, course, and enrollment information and support all major CRUD operations. The project must include sample data, queries, updates, deletions, and meaningful outputs."

## Project Objective
Students will design and develop a MongoDB-based application to manage student registrations for university courses. The project should demonstrate proper use of CRUD operations:

- Create new student and course records
- Read and display data using queries
- Update student/course information
- Delete records when needed

## Project Description
Build a small database system for a university where:

- Students can be added to the system
- Courses can be created
- Students can enroll in courses
- Student details and course details can be viewed
- Records can be updated and deleted

The project should use MongoDB collections and show meaningful examples of real-world database operations.

## Suggested Collections

### 1. students
Example fields:
- student_id
- name
- department
- year
- email
- phone

### 2. courses
Example fields:
- course_id
- course_name
- faculty
- credits

### 3. enrollments
Example fields:
- enrollment_id
- student_id
- course_id
- semester
- grade

## Minimum Requirements

### Create Operations
- Insert at least 10 student records
- Insert at least 5 course records
- Insert enrollment records linking students and courses

### Read Operations
- Display all students
- Display all courses
- Find a student by student_id
- Find students from a particular department
- Find courses with credits greater than a given value
- Show all enrollments of a particular student

### Update Operations
- Update student phone number or email
- Update course faculty name
- Update student year
- Update grade in enrollment

### Delete Operations
- Delete one student record
- Delete one course record
- Delete all enrollments for a specific semester or student

## Deliverables
- Problem statement
- Collection design
- MongoDB commands or script
- Screenshots of outputs
- Short report explaining each CRUD operation used
- Conclusion on what they learned

## Evaluation Rubric
- Database design – 20 marks
- Create operations – 15 marks
- Read operations – 20 marks
- Update operations – 15 marks
- Delete operations – 15 marks
- Query complexity and correctness – 10 marks
- Report and presentation – 5 marks

## Implementation
This project is implemented using a Node.js script that connects to MongoDB and performs all the required CRUD operations.

To run the project:
1. Ensure MongoDB is running (using Docker: `docker run -d --name mongodb -p 27017:27017 mongo:latest`)
2. Install dependencies: `npm install`
3. Run the script: `node script.js`

The script will output the results of each operation to the console.