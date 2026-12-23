const express = require("express");
const travelRoutes = require("./routes/travelRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/", travelRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
