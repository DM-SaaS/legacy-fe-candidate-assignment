import express from "express";
import cors from "cors";

import { verifySignatureRoutes } from "./verify-signature.routes";

const app = express();
const PORT = process.env.PORT || 3001;

/* Middleware */
app.use(express.json());
app.use(cors());  

/* Routes */
verifySignatureRoutes(app);

/* Start the server */
app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
