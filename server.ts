import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Mock Data State
  let projects = [
    {
      id: "1",
      title: "Atmospheric Soundscape",
      description: "A digital audio experience exploring layered radial gradients and immersive sound design.",
      tags: ["React", "Web Audio API", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=1200&auto=format&fit=crop",
      link: "#"
    },
    {
      id: "2",
      title: "Data Precision Grid",
      description: "A technical dashboard focused on dense information display and mission-critical monitoring.",
      tags: ["TypeScript", "D3.js", "Express"],
      image: "https://images.unsplash.com/photo-1551288049-bbda486c2c75?q=80&w=1200&auto=format&fit=crop",
      link: "#"
    }
  ];

  let experience = [
    {
      id: "1",
      company: "Tech Solutions Inc.",
      role: "Senior Frontend Engineer",
      period: "2022 - Present",
      description: "Leading the development of accessible and performant React applications for enterprise clients."
    },
    {
      id: "2",
      company: "Design Studio X",
      role: "Creative Developer",
      period: "2020 - 2022",
      description: "Bridged the gap between high-end design concepts and interactive web implementations using Framer Motion."
    }
  ];

  let siteConfig = {
    name: "Alex Rivera",
    role: "Developer",
    heroHighlight: "Excellence",
    bio: "Architecting seamless digital experiences with React and robust Node.js environments.",
    aboutText: "I am a multi-disciplinary developer focused on creating meaningful digital experiences. With over 5 years of experience in the industry, I have worked with various technologies and clients to deliver high-quality products.",
    email: "hello@alexrivera.com",
    location: "40.7128° N, 74.0060° W",
    availableForHire: true,
    socialLinks: [
      { label: "Github", url: "#" },
      { label: "LinkedIn", url: "#" },
      { label: "Dribbble", url: "#" }
    ]
  };

  app.use(express.json());

  // Auth Middleware (Simple for this demo)
  const isAdmin = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader === "Bearer secret-admin-token") {
      next();
    } else {
      res.status(401).json({ error: "Unauthorized" });
    }
  };

  // API Routes
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    if (email === "siamrahmanoffice@gmail.com" && password === "siamr") {
      res.json({ token: "secret-admin-token" });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  app.get("/api/projects", (req, res) => res.json(projects));
  app.post("/api/projects", isAdmin, (req, res) => {
    const newProject = { ...req.body, id: Date.now().toString() };
    projects.push(newProject);
    res.json(newProject);
  });
  app.delete("/api/projects/:id", isAdmin, (req, res) => {
    projects = projects.filter(p => p.id !== req.params.id);
    res.json({ success: true });
  });

  app.get("/api/experience", (req, res) => res.json(experience));
  app.post("/api/experience", isAdmin, (req, res) => {
    const newExp = { ...req.body, id: Date.now().toString() };
    experience.push(newExp);
    res.json(newExp);
  });
  app.delete("/api/experience/:id", isAdmin, (req, res) => {
    experience = experience.filter(e => e.id !== req.params.id);
    res.json({ success: true });
  });

  app.get("/api/config", (req, res) => res.json(siteConfig));
  app.post("/api/config", isAdmin, (req, res) => {
    siteConfig = { ...siteConfig, ...req.body };
    res.json(siteConfig);
  });

  app.post("/api/contact", (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Contact message received from ${name} (${email}): ${message}`);
    res.status(200).json({ status: "success", message: "Message received" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
