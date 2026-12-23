const express = require("express");
//Write missing code here
// ---------- In-memory "database" ----------
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
  },
];

// ---------- Routes ----------

// GET all posts, with search via query parameters
let nextId = 3;

// GET post
router.get("/api/posts", (req, res) => {
  const { tag, author } = req.query;
  let result = posts;

  if (tag) {
    result = result.filter((item) =>
      item.tags.map((t) => t.toLowerCase()).includes(String(tag).toLowerCase())
    );
  }

  if (author) {
    result = result.filter(
      (item) => item.author.toLowerCase() === String(author).toLowerCase()
    );
  }

  res.status(200).json(result);
});



// GET one post
router.get("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((item) => item.id === id);

  if (!post) {
  res.status(404).json({ message: "Post not found" });
} else {
  res.status(200).json(post);
}

  res.status(200).json(post);
});



// POST create a post
router.post("/api/posts", (req, res) => {
  const { title, content, author, destination, tags } = req.body || {};

  if (!title || !content || !author || !destination) {
    return res.status(400).json({
      message: "Title, content, author and destination are required",
    });
  }

  if (tags !== undefined && !Array.isArray(tags)) {
    return res.status(400).json({ message: "Tags must be an array" });
  }

  const newPost = {
    id: nextId++,
    title: title,
    content: content,
    author: author,
    destination: destination,
    tags: tags || [],
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

// PUT update a post
router.put("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  const { title, content, author, destination, tags } = req.body || {};

  if (tags !== undefined && !Array.isArray(tags)) {
    return res.status(400).json({ message: "Tags must be an array" });
  }

  const existingPost = posts[index];
  const updatedPost = {
    id: id,
    title: title !== undefined ? title : existingPost.title,
    content: content !== undefined ? content : existingPost.content,
    author: author !== undefined ? author : existingPost.author,
    destination: destination !== undefined ? destination : existingPost.destination,
    tags: tags !== undefined ? tags : existingPost.tags,
  };

  posts.splice(index, 1, updatedPost);
  res.status(200).json(updatedPost);
});

// DELETE a post
router.delete("/api/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((item) => item.id === id);
    if(index!==-1){
        posts.splice(index,1);
        res.status(200).send(posts);
    }
    else{
        res.status(404).send('No Deletion');
    }

});


module.exports = router;
