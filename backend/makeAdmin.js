import mongoose from 'mongoose';
mongoose.connect('mongodb://localhost:27017/mern-ecommerce')
  .then(() => mongoose.connection.db.collection('users').updateMany({}, { $set: { role: 'admin' } }))
  .then((res) => console.log('Updated ' + res.modifiedCount + ' users to admin'))
  .then(() => process.exit(0))
  .catch(console.error);
