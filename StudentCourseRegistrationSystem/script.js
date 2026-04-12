const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'universityDB';

async function main() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log('Connected successfully to MongoDB');

    const db = client.db(dbName);

    // Collections
    const students = db.collection('students');
    const courses = db.collection('courses');
    const enrollments = db.collection('enrollments');

    // Clear collections for fresh start
    await students.deleteMany({});
    await courses.deleteMany({});
    await enrollments.deleteMany({});

    console.log('\n=== CREATE OPERATIONS ===');

    // Insert 10 student records
    const studentData = [
      { student_id: 'S001', name: 'Alice Johnson', department: 'Computer Science', year: 3, email: 'alice@example.com', phone: '123-456-7890' },
      { student_id: 'S002', name: 'Bob Smith', department: 'Mathematics', year: 2, email: 'bob@example.com', phone: '123-456-7891' },
      { student_id: 'S003', name: 'Charlie Brown', department: 'Physics', year: 4, email: 'charlie@example.com', phone: '123-456-7892' },
      { student_id: 'S004', name: 'Diana Prince', department: 'Computer Science', year: 3, email: 'diana@example.com', phone: '123-456-7893' },
      { student_id: 'S005', name: 'Eve Wilson', department: 'Mathematics', year: 1, email: 'eve@example.com', phone: '123-456-7894' },
      { student_id: 'S006', name: 'Frank Miller', department: 'Physics', year: 2, email: 'frank@example.com', phone: '123-456-7895' },
      { student_id: 'S007', name: 'Grace Lee', department: 'Computer Science', year: 4, email: 'grace@example.com', phone: '123-456-7896' },
      { student_id: 'S008', name: 'Henry Davis', department: 'Mathematics', year: 3, email: 'henry@example.com', phone: '123-456-7897' },
      { student_id: 'S009', name: 'Ivy Chen', department: 'Physics', year: 1, email: 'ivy@example.com', phone: '123-456-7898' },
      { student_id: 'S010', name: 'Jack Taylor', department: 'Computer Science', year: 2, email: 'jack@example.com', phone: '123-456-7899' }
    ];

    const studentInsertResult = await students.insertMany(studentData);
    console.log(`Inserted ${studentInsertResult.insertedCount} student records`);

    // Insert 5 course records
    const courseData = [
      { course_id: 'C001', course_name: 'Introduction to Programming', faculty: 'Dr. Smith', credits: 3 },
      { course_id: 'C002', course_name: 'Calculus I', faculty: 'Dr. Johnson', credits: 4 },
      { course_id: 'C003', course_name: 'Physics Fundamentals', faculty: 'Dr. Brown', credits: 3 },
      { course_id: 'C004', course_name: 'Data Structures', faculty: 'Dr. Davis', credits: 3 },
      { course_id: 'C005', course_name: 'Linear Algebra', faculty: 'Dr. Wilson', credits: 4 }
    ];

    const courseInsertResult = await courses.insertMany(courseData);
    console.log(`Inserted ${courseInsertResult.insertedCount} course records`);

    // Insert enrollment records
    const enrollmentData = [
      { enrollment_id: 'E001', student_id: 'S001', course_id: 'C001', semester: 'Fall 2023', grade: 'A' },
      { enrollment_id: 'E002', student_id: 'S001', course_id: 'C004', semester: 'Fall 2023', grade: 'B+' },
      { enrollment_id: 'E003', student_id: 'S002', course_id: 'C002', semester: 'Fall 2023', grade: 'A-' },
      { enrollment_id: 'E004', student_id: 'S003', course_id: 'C003', semester: 'Fall 2023', grade: 'B' },
      { enrollment_id: 'E005', student_id: 'S004', course_id: 'C001', semester: 'Fall 2023', grade: 'A' },
      { enrollment_id: 'E006', student_id: 'S004', course_id: 'C004', semester: 'Fall 2023', grade: 'A-' },
      { enrollment_id: 'E007', student_id: 'S005', course_id: 'C002', semester: 'Fall 2023', grade: 'B+' },
      { enrollment_id: 'E008', student_id: 'S006', course_id: 'C003', semester: 'Fall 2023', grade: 'C+' },
      { enrollment_id: 'E009', student_id: 'S007', course_id: 'C001', semester: 'Fall 2023', grade: 'A' },
      { enrollment_id: 'E010', student_id: 'S008', course_id: 'C005', semester: 'Fall 2023', grade: 'B' }
    ];

    const enrollmentInsertResult = await enrollments.insertMany(enrollmentData);
    console.log(`Inserted ${enrollmentInsertResult.insertedCount} enrollment records`);

    console.log('\n=== READ OPERATIONS ===');

    // Display all students
    console.log('\nAll Students:');
    const allStudents = await students.find({}).toArray();
    console.log(allStudents);

    // Display all courses
    console.log('\nAll Courses:');
    const allCourses = await courses.find({}).toArray();
    console.log(allCourses);

    // Find a student by student_id
    console.log('\nStudent with ID S001:');
    const student = await students.findOne({ student_id: 'S001' });
    console.log(student);

    // Find students from a particular department
    console.log('\nStudents from Computer Science department:');
    const csStudents = await students.find({ department: 'Computer Science' }).toArray();
    console.log(csStudents);

    // Find courses with credits greater than 3
    console.log('\nCourses with credits > 3:');
    const highCreditCourses = await courses.find({ credits: { $gt: 3 } }).toArray();
    console.log(highCreditCourses);

    // Show all enrollments of a particular student
    console.log('\nEnrollments for student S001:');
    const studentEnrollments = await enrollments.find({ student_id: 'S001' }).toArray();
    console.log(studentEnrollments);

    console.log('\n=== UPDATE OPERATIONS ===');

    // Update student phone number
    const updatePhoneResult = await students.updateOne(
      { student_id: 'S001' },
      { $set: { phone: '987-654-3210' } }
    );
    console.log(`Updated phone for student S001: ${updatePhoneResult.modifiedCount} document(s) modified`);

    // Update course faculty name
    const updateFacultyResult = await courses.updateOne(
      { course_id: 'C001' },
      { $set: { faculty: 'Dr. Smith Jr.' } }
    );
    console.log(`Updated faculty for course C001: ${updateFacultyResult.modifiedCount} document(s) modified`);

    // Update student year
    const updateYearResult = await students.updateOne(
      { student_id: 'S002' },
      { $set: { year: 3 } }
    );
    console.log(`Updated year for student S002: ${updateYearResult.modifiedCount} document(s) modified`);

    // Update grade in enrollment
    const updateGradeResult = await enrollments.updateOne(
      { enrollment_id: 'E001' },
      { $set: { grade: 'A+' } }
    );
    console.log(`Updated grade for enrollment E001: ${updateGradeResult.modifiedCount} document(s) modified`);

    console.log('\n=== DELETE OPERATIONS ===');

    // Delete one student record
    const deleteStudentResult = await students.deleteOne({ student_id: 'S010' });
    console.log(`Deleted student S010: ${deleteStudentResult.deletedCount} document(s) deleted`);

    // Delete one course record
    const deleteCourseResult = await courses.deleteOne({ course_id: 'C005' });
    console.log(`Deleted course C005: ${deleteCourseResult.deletedCount} document(s) deleted`);

    // Delete all enrollments for a specific student
    const deleteEnrollmentsResult = await enrollments.deleteMany({ student_id: 'S010' });
    console.log(`Deleted enrollments for student S010: ${deleteEnrollmentsResult.deletedCount} document(s) deleted`);

    console.log('\n=== FINAL STATE ===');

    console.log('\nRemaining Students:');
    const remainingStudents = await students.find({}).toArray();
    console.log(remainingStudents);

    console.log('\nRemaining Courses:');
    const remainingCourses = await courses.find({}).toArray();
    console.log(remainingCourses);

    console.log('\nRemaining Enrollments:');
    const remainingEnrollments = await enrollments.find({}).toArray();
    console.log(remainingEnrollments);

  } catch (err) {
    console.error('An error occurred:', err);
  } finally {
    await client.close();
    console.log('\nConnection closed');
  }
}

main();