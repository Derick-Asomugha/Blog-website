import express from "express"
import path from 'path';
import { fileURLToPath } from 'url';


const app = express();
const port = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
let savedPost = [];


const introduction = `Hi there, I'm Nnamdi Derick — a curious mind, a developer in motion, and someone who believes that growth doesn’t always come from answers, but often from the questions we dare to ask ourselves.
This blog is my open notebook — a space where I share the messy, meaningful, and sometimes misunderstood parts of being a developer and, more importantly, a human being trying to make sense of it all. You won’t find perfect solutions or polished tutorials here (at least not always). What you will find is raw experience — the ups and downs, the breakthroughs and breakdowns, the “why am I doing this?” moments followed by “oh, that’s why.”
I started this blog not just to write about code or tech trends (though those will appear), but to document the internal dialogue that runs parallel to every project I start, every bug I chase, every late-night debug session that bleeds into dawn. This is about reflection. This is about remembering that developers aren’t machines; we build systems, but we live inside stories.
Whether you're a beginner just stepping into this world or someone who's been building for years and still feels lost sometimes — you're not alone. Here, I talk about the imposter syndrome that lingers even after shipping code, the mental burnout that comes from endless learning loops, the joy of small wins, and the importance of stepping away from the keyboard when your brain is fried.
You’ll get to see what I’m learning — not just technically, but emotionally. You'll read about my failures, because I believe they deserve just as much space as my wins. And you'll see the evolution — not just of my code, but of my thinking, my values, and my voice.
This blog is for developers who are tired of pretending they have it all together. It's for people who want to build things — but also want to understand why they build, how it affects them, and what they’re becoming in the process.
If that resonates with you, welcome. Let’s grow — one reflection at a time.`;
const about = `About Me
Hey, I’m Nnamdi Derick.
I’m a developer, but also someone who constantly questions, reflects, and tries to grow beyond the code. This blog is more than just a tech journal — it’s a place where I process my thoughts, document the highs and lows of my journey, and share the lessons that come from living and building in the real world.
I didn’t start out with all the answers — I still don’t have them. But that’s the point. I believe in showing the raw side of the process: the doubt, the burnout, the small wins that matter more than they seem. Every error, every breakthrough, every “I have no idea what I’m doing” moment is part of the story.
I created this space not just to reflect, but to connect — with other developers, thinkers, and creators who know that growth is never a straight line. Here, I share what I’m learning, how I’m failing, and why I keep going.
Thanks for being here. Let’s keep figuring it out together.`;
const contact = `Have a question, feedback, or something you'd like to share?
I'm always open to connecting with fellow developers, readers, and anyone who finds value in the reflections I share here. Whether you're reaching out about a project, want to discuss an idea, or simply want to say hello — I'd be glad to hear from you.
This blog is intended to be a two-way conversation. If anything you've read resonates with you or sparks a thought you'd like to share, feel free to reach out directly.
You can contact me via:
Email: nnamdi.derick@example.com
Phone: +234 800 000 0000
Alternatively, if there’s a contact form available on this site, you're welcome to use that as well.
Thank you for visiting — your presence and engagement mean a lot.
—`

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({extended: true}));
app.set("view engine", 'ejs');

app.get("/", (req, res) => {
    res.render("home", 
        {introduction : introduction,
         savedPost : savedPost
        })
});
app.get("/about", (req, res) => {
    res.render("about", {about : about})
});
app.get("/contact", (req, res) => {
    res.render("contact", {contact : contact})
});
app.get("/compose", (req, res) => {
    res.render("compose")
});

app.post("/composedBlog", (req, res) => {
    const finished = {
        title: req.body.title,
        post: req.body.post
    };
    savedPost.push(finished);
    res.redirect('/');
});
app.post("/deletedPost", (req, res) => {
    const index = parseInt(req.body.index, 10);
    if (!isNaN(index) && index >= 0 && index < savedPost.length) {
        savedPost.splice(index, 1);
    }
    
    res.redirect("/")
});
app.get("/post/:postName", (req, res) => {
    const title = req.params.postName.toLowerCase().replace(/-/g, " ")
    const foundPost = savedPost.find(post => post.title.toLowerCase().replace(/-/g, " ") === title )
    if (foundPost) {
       res.render("post", {
    foundPost: {
        title: foundPost.title,
        post: foundPost.post
    }
      });
    }else {
        res.status(404).send("Post not found");
    }
});
app.listen(port, () => {
    console.log("server is running fine on port 3000")
})

