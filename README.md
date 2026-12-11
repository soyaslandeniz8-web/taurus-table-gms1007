# Taurus Table

Taurus Table is a student restaurant concept inspired by Antalya's seasonal produce, the Taurus Mountains and the Mediterranean coast.

## Project files

- `index.html` — restaurant website and seasonal menu
- `service.html` — restaurant service management dashboard
- `Code.gs` — optional Google Sheets service data connector
- `assets/` — logo and generated restaurant and food images

## Run locally

Open `index.html` in a browser to view the restaurant website. Open `service.html` for the service dashboard. Keep the `assets` folder beside both HTML files so the website images load.

The service dashboard stores data in the current browser by default. To share service data between devices, create a Google Apps Script project, paste in `Code.gs`, and deploy it as a web app. Then open **Google Sheets** in the service dashboard and paste the web app URL. The connected spreadsheet is [Taurus Table Service Data](https://docs.google.com/spreadsheets/d/1WnpVnRN102DcCEemmJEJYmpImrtIa7jYOgOg89u7FHY/edit).

**Public endpoint:** the Apps Script web app must allow access to anyone with its URL so GitHub Pages can connect. Anyone who obtains that URL can read and change the demo service data. Use demonstration data only; do not store real guest, payment or personal information. The spreadsheet itself can remain private.

Each device needs the web app URL once. On later visits the dashboard loads the shared data from Sheets; use **Refresh from Sheet** to load the latest data manually. Changes are saved to the local browser and sent to the sheet. If you leave Sheets disconnected, the dashboard continues to work locally.

## GitHub Pages

To publish the website, open the repository's **Settings → Pages**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save. The restaurant website will be available at the repository's Pages URL; the service dashboard will be at `/service.html`.

## Team

- Deniz Soyaslan
- Mehmet Efe Çoban

## Concept contact details

The email and phone number shown on the website are demonstration placeholders for the course project.

