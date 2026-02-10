import dotenv from "dotenv";
import app from "./app";

dotenv.config();

console.log(process.env.PORT);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
