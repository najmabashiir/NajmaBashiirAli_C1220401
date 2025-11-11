const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");

async function insertStudents() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("university");
    const students = db.collection("students");

    const result = await students.insertMany([
      { name: "Najma Bashir", age: 20, department: "Computer Science" },
      { name: "Fatima Noor", age: 26, department: "Information Technology" },
      { name: "Osman Hassan", age: 19, department: "Software Developer" },
      { name: "Layla Abdi", age: 30, department: "Hardware Engineer" },
    ]);

    console.log(`Inserted ${result.insertedCount} students into the collection.`);
  } catch (err) {
    console.error("Error inserting students:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}


async function findStudent(name) {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("university");
    const students = db.collection("students");

    const student = await students.findOne({ name });
    if (student) {
      console.log("Found student:", student);
    } else {
      console.log(`No student found with name: ${name}`);
    }

  } catch (err) {
    console.error("Error finding student:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}


async function findAllStudents() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("university");
    const students = db.collection("students");

    const allStudents = await students.find().toArray();
    console.log("All students:");
    console.table(allStudents);

  } catch (err) {
    console.error("Error finding all students:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}

async function deleteStudents() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("university");
    const students = db.collection("students");

    const result = await students.deleteMany({
      name: { $in: ["Fatima Noor"] },
    });

    console.log(`Deleted ${result.deletedCount} students.`);
  } catch (err) {
    console.error("Error deleting students:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}

async function updateStudents() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("university");
    const students = db.collection("students");

    const result = await students.updateMany({}, { $set: { status: "active" } });
    console.log(`Updated ${result.modifiedCount} students (status set to active).`);
  } catch (err) {
    console.error("Error updating students:", err);
  } finally {
    await client.close();
    console.log("Connection closed");
  }
}


// insertStudents();
// findStudent("Osman Hassan");
// findAllStudents();
// updateStudents();
// deleteStudents();

