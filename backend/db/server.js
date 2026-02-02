import express from "express";
import pg from "pg";
import cors from "cors";

const app = express();
const port = 5000;

app.use(cors()); // ✅ THIS LINE FIXES THE ERROR
app.use(express.json());

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "scorecard",
  password: "Kishanth@007",
  port: 5432,
});

db.connect();

app.get("/", async (req, res) => {
  const team1 = await db.query("SELECT * FROM player_info WHERE team_id = 1");

  const team2 = await db.query(
    "SELECT * FROM player_info WHERE team_id = 2 AND (role = 2 OR role = 4)",
  );

  res.json({
    team1: team1.rows,
    team2: team2.rows,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
