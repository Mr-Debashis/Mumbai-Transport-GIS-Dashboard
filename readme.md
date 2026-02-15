# 🗺️ Mumbai Transport GIS Dashboard

A modern, interactive Web GIS dashboard built using **OpenLayers** to
visualize Mumbai's railway and metro transport network.

This project demonstrates advanced client-side GIS development including
dynamic layer management, shapefile upload, measurement tools, dark mode
support, and a fully responsive UI.

------------------------------------------------------------------------

## 🌐 Project Overview

The **Mumbai Transport GIS Dashboard** is a fully functional Web GIS
application that allows users to:

-   Visualize transport infrastructure
-   Toggle map layers dynamically
-   Upload external spatial data
-   Measure distances and areas
-   Search stations interactively
-   View feature attributes in styled popups
-   Switch between basemaps
-   Toggle dark mode with persistence

This project showcases real-world Web GIS architecture and UI/UX best
practices.

------------------------------------------------------------------------

## 🚀 Features

### 🗂 Layer Management

-   Railway Stations
-   Railway Lines
-   Metro Stations
-   Metro Lines
-   Auto Zoom to Layer
-   Dynamic Legend Updates

### 🗺 Basemap Switching

-   OpenStreetMap (OSM)
-   Esri World Imagery (Satellite)
-   Stamen Toner (via Stadia Maps)

### 🔍 Smart Search

-   Search stations by name
-   Smooth animated zoom
-   Controlled zoom level

### 📏 Measurement Tools

-   Measure Distance
-   Measure Area
-   Clear Measurement
-   Proper interaction handling

### 📤 Upload Spatial Data

Supports:

-   Zipped Shapefile (`.zip`)
-   GeoJSON (`.geojson`, `.json`)

Features:

-   Client-side shapefile parsing (via `shp.js`)
-   Auto extent zoom
-   Dynamic uploaded layer list
-   Remove uploaded layers
-   Dynamic legend integration

------------------------------------------------------------------------

## 🏗 Tech Stack

  Technology             Purpose
  ---------------------- -------------------------------
  OpenLayers             Mapping engine
  JavaScript (Vanilla)   Application logic
  HTML5                  Structure
  CSS3 (Flexbox)         Layout & styling
  shp.js                 Client-side shapefile parsing

------------------------------------------------------------------------

## 📂 Project Structure

Mumbai-Transport-GIS-Dashboard/ │ ├── index.html ├── style.css ├──
main.js │ ├── data/ │ ├── railway_stations.geojson │ ├──
railway_lines.geojson │ ├── metro_stations.geojson │ └──
metro_lines.geojson │ ├── libs/ │ └── openlayers/ │ ├── ol.js │ └──
ol.css │ └── README.md

------------------------------------------------------------------------

## ⚙️ Installation & Usage

1️⃣ Clone the Repository:

``` bash
git clone https://github.com/yourusername/mumbai-transport-gis-dashboard.git
```

2️⃣ Navigate to Project Folder:

``` bash
cd mumbai-transport-gis-dashboard
```

3️⃣ Open `index.html` in browser\
OR use a local server (recommended).

------------------------------------------------------------------------

## 📤 Uploading Shapefiles

To upload a shapefile:

1.  Zip the required files:
    -   `.shp`
    -   `.shx`
    -   `.dbf`
2.  Upload the `.zip` file in the Upload panel.

------------------------------------------------------------------------

## 🧠 Key Technical Concepts Demonstrated

-   Vector layer creation
-   Dynamic layer visibility management
-   Extent-based animated zoom
-   Client-side shapefile parsing
-   Overlay popup management
-   Responsive GIS dashboard design

------------------------------------------------------------------------

## 🔒 License

MIT License

Copyright (c) 2026 Debashis Patra

Permission is hereby granted, free of charge, to any person obtaining a
copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.

------------------------------------------------------------------------

## 👨‍💻 Author

**Debashis Patra**\
GIS Developer \| Web GIS Enthusiast

------------------------------------------------------------------------

## ⭐ Support

If you like this project, give it a ⭐ on GitHub and feel free to fork
and improve it.
