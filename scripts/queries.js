// Adapted from shell commands for noninteractive mongosh.
const db = connect('mongodb://127.0.0.1:27017/school_practice_' + Date.now());
print('Database: ' + db.getName());
printjson(db.students.insertOne({ name: 'Alex', age: 21, grade: 'A' }));
printjson(db.students.insertMany([
{ name: 'Ravi', age: 22, grade: 'B' },
{ name: 'Sara', age: 20, grade: 'A' },
{ name: 'Mina', age: 23, grade: 'C' }
]));
printjson(db.students.find().toArray());
printjson(db.students.find({ grade: 'A' }).toArray());
printjson(db.students.find({ age: { $gt: 20 } }).toArray());
printjson(db.students.find({ grade: { $in: ['A', 'B'] } }).toArray());
printjson(db.students.find({ $or: [{ grade: 'C' }, { age: { $lt: 21 } }] }).toArray());
printjson(db.students.findOne({ name: 'Sara' }));
printjson(db.students.updateOne({ name: 'Ravi' }, { $set: { grade: 'A' } }));
printjson(db.students.updateMany({}, { $inc: { age: 1 } }));
printjson(db.students.updateOne({ name: 'Alex' }, { $push: { skills: 'React' } }));
printjson(db.students.updateOne({ name: 'Alex' }, { $unset: { skills: '' } }));
printjson(db.students.updateOne(
{ name: 'Tina' },
{ $set: { age: 19, grade: 'B' } },
{ upsert: true }
));
printjson(db.students.deleteOne({ name: 'Mina' }));
printjson(db.students.deleteMany({ grade: 'C' }));
