import express from "express";
import path from "node:path";
import {
  getAllMessages,
  getMessageById,
  postNewMessage,
} from "./db/queries.js";

const app = express();
const PORT = 8080;

app.set("views", path.join(process.cwd(), "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.urlencoded({ extended: true }));

app.route("/").get(async (req, res) => {
  const data = await getAllMessages();
  res.render("index", { messages: data });
});

app
  .route("/new")
  .get((req, res) => {
    res.render("new");
  })
  .post(async (req, res) => {
    const { content, author } = req.body;
    await postNewMessage(author, content);
    res.redirect("/");
  });

app.route("/:id").get(async (req, res) => {
  const { id } = req.params;

  try {
    const message = await getMessageById(id);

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
