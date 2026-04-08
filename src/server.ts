import express, { Request, Response } from "express";

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Classroom backend is running" });
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
