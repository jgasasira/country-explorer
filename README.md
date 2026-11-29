# Travel & Country Explorer

A responsive web application that helps travelers, students, and researchers explore global destinations by city or country name, filter by geographic region, and sort by population or alphabetical order.

## Live Deployment Links
* **Load Balancer (HAProxy):** jgasasira.tech (IP: `http://18.135.27.180`)
* **Web Server 01 (`7272-web-01`):** `http://18.135.27.194`
* **Web Server 02 (`7272-web-02`):** `http://18.175.237.53`

## Demo Video
* **Video Walkthrough (< 2 minutes):** [Watch Demo Video](https://youtu.be/acNwiDDFj6U)

## Features
* **Live Destination Search:** Queries the Open-Meteo Geocoding API as you type to return up to 100 matching cities/locations worldwide.
* **Region Filtering:** Filters results by `All Regions`, `Africa`, `Americas`, `Asia`, `Europe`, and `Oceania` based on destination timezones.
* **Dynamic Sorting:** Sorts matching locations alphabetically (`A–Z`) or by population (`High–Low` and `Low–High`).
* **Error & Empty-State Handling:** Displays clear user feedback during loading, when no destinations match a search query, or if the network/API fails.

## APIs & Attribution
* Location & demographic data provided by the [Open-Meteo Geocoding API](https://open-meteo.com).
* Country flags provided by [Flagcdn.com](https://flagcdn.com).

## How to Run Locally
1. Clone this repository:
   ```bash
   git clone https://github.com
   cd country-explorer
   ```
2. Open the folder in **VS Code** and launch `index.html` using the **Live Server** extension (or run `python -m http.server 8000` and open `http://localhost:8000`).

## Server & Load Balancer Deployment
1. **Web01 (`18.135.27.194`) & Web02 (`18.175.237.53`):**
   * Installed Nginx (`sudo apt update && sudo apt install -y nginx`).
   * Cloned the repository and copied `index.html`, `style.css`, and `app.js` into `/var/www/html/`.
   * Added custom `X-Served-By` headers (`7272-web-01` and `7272-web-02`) in `/etc/nginx/nginx.conf` to verify traffic distribution.
2. **Load Balancer (`7272-lb-01` — `18.135.27.180`):**
   * Configured HAProxy (`/etc/haproxy/haproxy.cfg`) with `balance roundrobin` across `18.135.27.194:80` and `18.175.237.53:80` with HTTPS termination on `https://jgasasira.tech`.
   * Verified round-robin balancing using `curl -sILk http://18.135.27.180 | grep -i X-Served-By`.
