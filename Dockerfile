# Start from a tiny, ready-made web server image (Nginx)
FROM nginx:alpine

# Copy our app files into the folder Nginx serves websites from
COPY index.html style.css script.js /usr/share/nginx/html/

# Document that the container listens on port 80
EXPOSE 80
