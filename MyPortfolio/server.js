import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";
import User from "./server/models/user.model.js";

mongoose.Promise = global.Promise;
mongoose.connect(config.mongoUri).then(async () => {
  console.log("Connected to the database!");

  // Hardcoded Admin account in MongoDB
  const adminExists = await User.findOne({ email: "admin@portfolio.com" });
  if (!adminExists) {
    const admin = new User({
      name: "Admin",
      email: "admin@portfolio.com",
      password: "admin123",
      role: "admin",
    });
    await admin.save();
    console.log("Hardcoded admin created: admin@portfolio.com");
  }
});

mongoose.connection.on("error", () => {
  throw new Error(`unable to connect to database: ${config.mongoUri}`);
});

app.get("/", (req, res) => {
  res.json({ message: "Welcome to My Portfolio application." });
});

app.listen(config.port, (err) => {
  if (err) {
    console.log(err);
  }
  console.info("Server started on port %s.", config.port);
});
