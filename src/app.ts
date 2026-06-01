import express from "express";
import { router } from "./routes";
import cors from "cors";

export function creatApp() { 

    const app = express();

    app.use(express.json());

    app.use('/api', router);

    const corsOptions = {

        origin: '*',  // Permite que qualquer site acesse a API
        methods: ['GET'],  // Métodos HTTP permitidos

    }

    app.use(cors());

    return app;
}
