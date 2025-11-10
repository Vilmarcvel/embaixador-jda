import express from express;
import bodyParser from body-parser;
import cors from cors;

const app = express();
app.use(cors());
app.use(bodyParser.json());

let embaixadores = [];  dados salvos temporariamente (pode trocar por banco depois)

app.post(apiregistrar, (req, res) = {
  const { nome, email } = req.body;
  const codigo = Math.random().toString(36).substring(2, 8);
  const link = `httpsjogadordealuguel.comref=${codigo}`;

  const novo = { nome, email, codigo, pontos 0 };
  embaixadores.push(novo);
  console.log(Novo embaixador, novo);

  res.json({ success true, link });
});

app.get(apilista, (req, res) = {
  res.json(embaixadores);
});

app.listen(3000, () = console.log(Servidor Embaixador rodando na porta 3000));
