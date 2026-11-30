import app from "./app";
import { ENV } from "@/config/env.config";
import { connectToDatabase } from "@/config/database.config";

const PORT = ENV.PORT;

const startServer = async () => {
  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} in ${ENV.NODE_ENV} mode`);
  });
};

startServer();
