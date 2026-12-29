# India Weather App

A simple, beginner-friendly web app that shows live weather for all **28 states and 8 union territories of India**.

Built with plain **HTML, CSS, and JavaScript** — no frameworks, no build tools, and no API key required!

---

## Features

- Select any **State or Union Territory** in India
- Choose a **City** inside that state (defaults to the capital or a major city)
- Shows live:
  - Current temperature (with a **°C / °F** toggle)
  - Weather condition & emoji icon
  - "Feels like" temperature
  - Humidity (%)
  - Wind speed (km/h)
  - Last updated time (IST)
- Simple loading and error messages
- Clean, mobile-friendly design

---

## Project Files

```text
weather/
├── index.html     # Page structure (dropdowns, button, weather card)
├── style.css      # Visual styling (colors, spacing, layout)
├── script.js      # App logic (location data, API fetch, updating the page)
├── Dockerfile     # Recipe to build a Docker image for this app
├── .dockerignore  # Files to skip when building the Docker image
└── README.md      # This guide
```

### What each file does

1. **`index.html`**
   Creates the skeleton of the page: the title, the State and City `<select>` dropdowns, the **Get Weather** button, and the card where weather details appear.

2. **`style.css`**
   Makes the page look clean using CSS Flexbox, Grid, rounded corners, soft shadows, and a light blue background gradient.

3. **`script.js`**
   Organized into 7 easy-to-read sections:
   1. `INDIA_LOCATIONS` — Stores each state/UT and its cities with latitude (`lat`) and longitude (`lon`).
   2. Selecting HTML elements using `document.getElementById(...)`.
   3. Helper functions to convert weather codes to icons/text and convert °C to °F.
   4. Functions to fill the State and City dropdown menus.
   5. `renderWeather()` — Updates the text on the page using the fetched data.
   6. `fetchWeather()` — Calls the free [Open-Meteo API](https://open-meteo.com/) using `fetch()` and `async/await`.
   7. Event listeners — React when the user picks a state, picks a city, clicks **Get Weather**, or toggles **°C / °F**.

---

## How to Run the App

### Option 1: Open directly in your browser
Double-click `index.html` in File Explorer (it works right away because Open-Meteo supports direct browser requests).

### Option 2: Run with a local web server (recommended)
Open PowerShell inside `c:\practice\weather` and run:

```powershell
python -m http.server 8000
```

Then open your browser and visit:

```text
http://localhost:8000
```

To stop the server, press `Ctrl + C` in the terminal.

---

## Run with Docker (Containerize the App)

If you are learning Docker, this project already includes a [`Dockerfile`](Dockerfile) and [`.dockerignore`](.dockerignore) so you can package and run it in a container.

> **Quick idea:**
> - **Image** = The packaged blueprint (your files + a web server).
> - **Container** = A running copy of that image.

### What the `Dockerfile` does

```dockerfile
# Start from a tiny, ready-made web server image (Nginx)
FROM nginx:alpine

# Copy our app files into the folder Nginx serves websites from
COPY index.html style.css script.js /usr/share/nginx/html/

# Document that the container listens on port 80
EXPOSE 80
```

- **`FROM nginx:alpine`** — Uses a lightweight web server (**Nginx**) to deliver your files to the browser, just like `python -m http.server` did earlier.
- **`COPY ... /usr/share/nginx/html/`** — Puts your HTML, CSS, and JavaScript files into the folder Nginx serves.
- **`EXPOSE 80`** — Notes that Nginx listens on port `80` inside the container.

### Step 1: Make sure Docker is installed and running
Open PowerShell and check:

```powershell
docker --version
```

*(On Windows, open **Docker Desktop** and wait until it says it is running.)*

### Step 2: Build the Docker image
Run this inside `c:\practice\weather`:

```powershell
docker build -t india-weather-app .
```

- **`-t india-weather-app`** — Gives your image a friendly name (`-t` = tag).
- **`.`** — Means "use the `Dockerfile` in the current folder".

### Step 3: Run a container from the image

```powershell
docker run -d -p 8080:80 --name weather-container india-weather-app
```

- **`-d`** — Runs in the background (detached mode).
- **`-p 8080:80`** — Connects port `8080` on your computer to port `80` inside the container.
- **`--name weather-container`** — Gives the running container a name.
- **`india-weather-app`** — The image to run.

Now open your browser and visit:

```text
http://localhost:8080
```

### Helpful Docker commands

```powershell
# See all images on your computer
docker images

# See running containers
docker ps

# Stop the container
docker stop weather-container

# Remove the stopped container
docker rm weather-container

# Remove the image (optional)
docker rmi india-weather-app
```

### After you edit your code
Containers use a snapshot of your files from build time. To see changes inside Docker:

```powershell
docker stop weather-container
docker rm weather-container
docker build -t india-weather-app .
docker run -d -p 8080:80 --name weather-container india-weather-app
```

---

## Push This Project to GitHub

If you are learning Git and GitHub, here is how to upload this project online.

> **Quick idea:**
> - **Git** = A tool on your computer that tracks changes to your files.
> - **GitHub** = A website that stores your Git project online so you can back it up and share it.

### Before you start
Check that Git is installed:

```powershell
git --version
```

If this is your **first time** using Git on this computer, tell Git who you are (use your GitHub name and email):

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

### Step 1: Create an empty repository on GitHub
1. Log in to [GitHub](https://github.com/).
2. Click the **`+`** icon (top right) → **New repository**.
3. Give it a name, for example: `india-weather-app`.
4. Leave **"Add a README file"**, **".gitignore"**, and **"license"** **unchecked** (because your folder already has files).
5. Click **Create repository**.
6. Copy the repository URL shown on the page (it looks like `https://github.com/<your-username>/india-weather-app.git`).

### Step 2: Initialize Git and save your first snapshot
Open PowerShell inside `c:\practice\weather` and run:

```powershell
# 1. Start tracking this folder with Git
git init

# 2. Check which files Git sees
git status

# 3. Stage all files (get them ready to save)
git add .

# 4. Save a snapshot with a short message
git commit -m "Initial commit: India Weather App"

# 5. Name the default branch "main"
git branch -M main
```

- **`git init`** — Creates a hidden `.git` folder so Git can track history.
- **`git add .`** — Picks all files in the current folder (`.`) to include in the next save.
- **`git commit -m "..."`** — Saves a permanent snapshot with a short description (`-m` = message).
- **`git branch -M main`** — Renames the branch to `main` (GitHub's standard default name).

### Step 3: Connect to GitHub and push your code
Replace `<your-username>` with your actual GitHub username:

```powershell
# Link your local folder to the GitHub repository
git remote add origin https://github.com/<your-username>/india-weather-app.git

# Upload your commits to GitHub
git push -u origin main
```

- **`origin`** — Just a nickname for your GitHub repository URL.
- **`-u`** — Remembers `origin main` so next time you can simply type `git push`.

> **Login tip:** On Windows, a GitHub sign-in window will pop up the first time you push — sign in through your browser and you're done. (If asked for a password in the terminal instead, use a GitHub **Personal Access Token**, not your account password.)

Refresh your GitHub repository page and you will see all your project files and this README!

### Pushing future changes
Whenever you edit a file later, run these 3 commands:

```powershell
git add .
git commit -m "Describe what you changed"
git push
```

*(Bonus: If you want to check what changed before adding, run `git status`.)*

---

## How the Weather API Works

This app uses the free **Open-Meteo Forecast API** (no account or key needed):

```text
https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FKolkata
```

It returns JSON containing the current weather values inside `data.current`, such as:

```json
{
  "current": {
    "time": "2026-12-28T18:45",
    "temperature_2m": 21.4,
    "relative_humidity_2m": 58,
    "apparent_temperature": 20.9,
    "weather_code": 0,
    "wind_speed_10m": 7.2
  }
}
```

---

## Ideas to Practice Next

If you are learning, try adding one of these small features yourself:

1. **Add more cities** — Add your hometown inside `INDIA_LOCATIONS` in `script.js`.
2. **Remember the last city** — Use `localStorage` so the app opens on the last location you checked.
3. **Change background color** — Make the background warmer for sunny weather or darker for rain/storms.
4. **Add a 3-day forecast** — Add `&daily=temperature_2m_max,temperature_2m_min` to the Open-Meteo URL and show upcoming highs and lows.
5. **Add a search box** — Filter cities by typing instead of using only dropdowns.
