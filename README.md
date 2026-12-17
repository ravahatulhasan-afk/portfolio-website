# Ravaha-tul-Hasan — Personal Portfolio Website

Personal portfolio website built with React, TypeScript, Tailwind CSS, Motion, and Three.js for the Operating Systems Lab Open-Ended Project (`Ubuntu Linux · Docker · GitHub · GitHub Pages`).

## Features

- **Interactive Title & Portfolio Stages**: Full-brightness 7-color interactive **R** crest Title page followed by smooth vertical transitions across Intro, Education, Skills, Featured Projects, Certifications, and Contact.
- **Hades & Apollo Themes**: Instant theme switching between **Hades** (Cyberpunk 2077 dark neon) and **Apollo** (high-contrast daylight architectural mode).
- **Interactive 3D Architecture Maps**: Three.js WebGL project diagrams with 360-degree orbital rotation, hover/click module inspection, and camera reset.
- **Procedural Dark Cathedral Audio**: Web Audio API cursor hover ticks, confirm chimes, and fog-gate transition audio with mute toggle.
- **Direct Document Access**: Verified PDF certificates and CV preview directly in the browser.

---

## Task 3: Run Locally Using Docker (Ubuntu Linux)

Make sure Docker Engine is installed and running (`sudo systemctl status docker`). From the project root directory, run:

### 1. Build the Docker Image
```bash
docker build -t ravaha-portfolio .
```

### 2. Verify the Created Image
```bash
docker images
```

### 3. Run the Portfolio Container
```bash
docker run -d -p 8080:80 --name ravaha-portfolio-web ravaha-portfolio
```
*(Alternatively, with Docker Compose: `docker compose up -d --build`)*

### 4. Verify the Running Container & Open in Browser
```bash
docker ps
docker logs ravaha-portfolio-web
```
Open your browser on Ubuntu and visit:
- **http://localhost:8080**

### 5. Useful OS Lab Inspection Commands (For Report Evidence)
```bash
# Inspect container resource usage (CPU, Memory, Net I/O)
docker stats --no-stream ravaha-portfolio-web

# Inspect container network & IP details
docker inspect ravaha-portfolio-web

# View processes running inside the container
docker top ravaha-portfolio-web

# Stop and remove container when finished
docker stop ravaha-portfolio-web && docker rm ravaha-portfolio-web
```
