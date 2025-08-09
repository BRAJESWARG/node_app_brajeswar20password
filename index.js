const { Client } = require('pg');


require('dotenv').config();

const client = new Client({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

// CREATE USER brajeswar20 WITH PASSWORD 'brajeswar20password';
// psql -h localhost -U brajeswar20 -d myappdb



// const client = new Client({
//     host: 'localhost',
//     port: 5432,
//     user: 'brajeswar20',
//     password: 'brajeswar20password',
//     database: 'myappdb',
// });

// async function main() {
//   try {
//     await client.connect();
//     console.log("✅ Connected to PostgreSQL");

//     // Create a table
//     await client.query(`
//       CREATE TABLE IF NOT EXISTS users (
//         id SERIAL PRIMARY KEY,
//         name VARCHAR(100),
//         email VARCHAR(100) UNIQUE
//       )
//     `);

//     // Insert a row
//     await client.query(`
//       if(SELECT 1 FROM users WHERE email = 'utsav@mihup.com'){
//       return;
//       }
//       else{
//         INSERT INTO users (name, email)
//         VALUES ('Utsav', 'utsav@mihup.com')
//       }


//     `);

//     // Query the table
//     const res = await client.query('SELECT * FROM users');
//     console.log("📄 Users:", res.rows);
//   } catch (err) {
//     console.error("❌ Error:", err);
//   } finally {
//     await client.end();
//   }
// }

async function main() {
  try {
    await client.connect();
    console.log("✅ Connected to PostgreSQL");

    // Create table if it doesn't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100),
        email VARCHAR(100) UNIQUE
      );
    `);

    // Define the user
    const newUser = {
      name: 'Anjan',
      email: 'anjan@example.com',
    };

    // Check if email exists
    const check = await client.query('SELECT * FROM users WHERE email = $1', [newUser.email]);

    if (check.rows.length > 0) {
      console.log(`⚠️ Email already exists: ${newUser.email}`);
    } else {
      // Insert if email not found
      await client.query(
        'INSERT INTO users (name, email) VALUES ($1, $2)',
        [newUser.name, newUser.email]
      );
      console.log(`✅ Inserted user: ${newUser.name}`);
    }

    // Show all users
    const res = await client.query('SELECT * FROM users ORDER BY id ASC');
    console.log("📄 Current users:");
    console.table(res.rows);

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await client.end();
    console.log("🔌 Connection closed.");
  }
}

main();
