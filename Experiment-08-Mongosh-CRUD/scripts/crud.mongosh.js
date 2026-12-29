use("fsd_exp08_db");
db.students.insertOne({ rollNo: "25EC01", name: "Mahima", branch: "ECE", semester: 3, marks: 88 });
printjson(db.students.find({ rollNo: "25EC01" }).toArray());
printjson(db.students.updateOne({ rollNo: "25EC01" }, { $set: { marks: 94 } }));
printjson(db.students.deleteOne({ rollNo: "25EC01" }));
