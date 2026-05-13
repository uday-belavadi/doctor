require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/belavadi-health-care';

async function fetchDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB:', MONGODB_URI);

    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log('\n📦 Collections found:', collections.length);

    for (const col of collections) {
      const docs = await db.collection(col.name).find({}).toArray();
      console.log('\n===============================');
      console.log('📁 Collection:', col.name, '(' + docs.length + ' documents)');
      console.log('===============================');
      console.log(JSON.stringify(docs, null, 2));
    }

    await mongoose.disconnect();
    console.log('\n✅ Done fetching database.');
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

fetchDatabase();
