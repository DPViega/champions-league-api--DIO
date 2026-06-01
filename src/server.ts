import { creatApp } from "./app";

const app = creatApp();
const port = process.env.PORT;

app.listen(port, () => {
    console.log(`✅ Servidor rodando em http://localhost:${port}`);
});