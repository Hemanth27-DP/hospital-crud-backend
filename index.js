const express = require("express");
const app = express();
const guestRoutes = require("./routes/guests");


app.use(express.json());


app.use("/guests", guestRoutes);


app.get("/", (req, res) => {
  res.send("Event Management API is running");
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
