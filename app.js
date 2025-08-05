import express from "express";
import path from "node:path";
import { data, getMessageById } from "./data.js";
import { formatDate } from "./utils.js";

const app = express();
const PORT = 8080;

app.set("views", path.join(process.cwd(), "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.urlencoded({ extended: true }));

app.route("/").get((req, res) => {
  res.render("index", { messages: data, formatDate: formatDate });
});

app
  .route("/new")
  .get((req, res) => {
    res.render("new");
  })
  .post((req, res) => {
    const { name, message } = req.body;
    data.push({
      id: data.length,
      message: message,
      author: name,
      added: new Date(),
    });
    res.redirect("/");
  });

app.route("/:id").get(async (req, res) => {
  const { id } = req.params;

  try {
    const message = await getMessageById(parseInt(id));

    if (!message) {
      res
        .status(404)
        .render("error", { error: { message: "Message not found!" } });
      return;
    }

    res.render("message", { message: message });
  } catch (err) {
    console.error(err);
  }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.statusCode || 500).render("error", { error: err });
});

app.listen(PORT, () => {
  console.log(`App is running at localhost:${PORT}!`);
});
