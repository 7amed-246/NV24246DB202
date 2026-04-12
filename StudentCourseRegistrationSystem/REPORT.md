# Project Report: Student Course Registration Management System using MongoDB

## Introduction
This project implements a MongoDB-based Student Course Registration Management System for a university. The system manages student information, course details, and enrollment records using three main collections: `students`, `courses`, and `enrollments`.

## Database Design
The database uses three collections with the following schemas:

### Students Collection
```json
{
  "student_id": "string",
  "name": "string",
  "department": "string",
  "year": "number",
  "email": "string",
  "phone": "string"
}
```

### Courses Collection
```json
{
  "course_id": "string",
  "course_name": "string",
  "faculty": "string",
  "credits": "number"
}
```

### Enrollments Collection
```json
{
  "enrollment_id": "string",
  "student_id": "string",
  "course_id": "string",
  "semester": "string",
  "grade": "string"
}
```

## CRUD Operations Implementation

### Create Operations
1. **Insert Student Records**: Used `insertMany()` to add 10 student documents with all required fields.
   - Command: `db.students.insertMany(studentData)`
   - Result: Successfully inserted 10 documents

2. **Insert Course Records**: Used `insertMany()` to add 5 course documents.
   - Command: `db.courses.insertMany(courseData)`
   - Result: Successfully inserted 5 documents

3. **Insert Enrollment Records**: Used `insertMany()` to create relationships between students and courses.
   - Command: `db.enrollments.insertMany(enrollmentData)`
   - Result: Successfully inserted 10 documents

### Read Operations
1. **Display All Students**: Used `find({}).toArray()` to retrieve all student documents.
   - Command: `db.students.find({}).toArray()`
   - Purpose: View complete student database

2. **Display All Courses**: Used `find({}).toArray()` to retrieve all course documents.
   - Command: `db.courses.find({}).toArray()`
   - Purpose: View complete course catalog

3. **Find Student by ID**: Used `findOne()` with a filter on `student_id`.
   - Command: `db.students.findOne({ student_id: 'S001' })`
   - Purpose: Quick lookup of specific student information

4. **Find Students by Department**: Used `find()` with department filter.
   - Command: `db.students.find({ department: 'Computer Science' }).toArray()`
   - Purpose: Department-wise student listing

5. **Find Courses by Credits**: Used `find()` with `$gt` operator for credits greater than 3.
   - Command: `db.courses.find({ credits: { $gt: 3 } }).toArray()`
   - Purpose: Filter courses by credit requirements

6. **Show Student Enrollments**: Used `find()` to get all enrollments for a specific student.
   - Command: `db.enrollments.find({ student_id: 'S001' }).toArray()`
   - Purpose: View student's course registration history

### Update Operations
1. **Update Student Phone**: Used `updateOne()` with `$set` operator.
   - Command: `db.students.updateOne({ student_id: 'S001' }, { $set: { phone: '987-654-3210' } })`
   - Purpose: Modify contact information

2. **Update Course Faculty**: Used `updateOne()` to change faculty name.
   - Command: `db.courses.updateOne({ course_id: 'C001' }, { $set: { faculty: 'Dr. Smith Jr.' } })`
   - Purpose: Update course instructor information

3. **Update Student Year**: Used `updateOne()` to increment academic year.
   - Command: `db.students.updateOne({ student_id: 'S002' }, { $set: { year: 3 } })`
   - Purpose: Update academic progress

4. **Update Enrollment Grade**: Used `updateOne()` to modify grade.
   - Command: `db.enrollments.updateOne({ enrollment_id: 'E001' }, { $set: { grade: 'A+' } })`
   - Purpose: Update academic performance records

### Delete Operations
1. **Delete Student Record**: Used `deleteOne()` to remove a student.
   - Command: `db.students.deleteOne({ student_id: 'S010' })`
   - Purpose: Remove student from system

2. **Delete Course Record**: Used `deleteOne()` to remove a course.
   - Command: `db.courses.deleteOne({ course_id: 'C005' })`
   - Purpose: Remove course from catalog

3. **Delete Student Enrollments**: Used `deleteMany()` to remove all enrollments for a student.
   - Command: `db.enrollments.deleteMany({ student_id: 'S010' })`
   - Purpose: Clean up enrollment records when student is removed

## Technical Implementation
- **Language**: JavaScript (Node.js)
- **Database**: MongoDB
- **Driver**: MongoDB Node.js Driver
- **Connection**: Local MongoDB instance running in Docker container
- **Database Name**: universityDB

## Key Features Demonstrated
1. **Data Relationships**: Enrollments collection links students and courses
2. **Query Flexibility**: Various query types including exact matches, ranges, and filters
3. **Atomic Operations**: Each CRUD operation is performed atomically
4. **Data Integrity**: Use of unique identifiers (student_id, course_id, enrollment_id)
5. **Real-world Scenarios**: Operations reflect typical university management tasks

## Challenges and Solutions
1. **Data Consistency**: Ensured referential integrity by deleting related enrollments when removing students
2. **Query Optimization**: Used appropriate MongoDB methods for different query types
3. **Error Handling**: Implemented try-catch blocks for robust error management

## Conclusion
This project successfully demonstrates a complete MongoDB-based CRUD system for managing university course registrations. The implementation covers all required operations with meaningful data and queries that reflect real-world usage patterns.

Key learnings:
- MongoDB's document-based structure is well-suited for flexible data models
- Proper indexing and query design is crucial for performance
- Atomic operations ensure data consistency
- The Node.js driver provides a clean interface for database interactions
- Careful planning of data relationships prevents integrity issues

The system can be extended with additional features like user authentication, advanced analytics, and automated grade calculations.