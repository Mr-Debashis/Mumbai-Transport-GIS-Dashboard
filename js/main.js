// +++++++++++++++++++++++++++ BASEMAPS +++++++++++++++++++++++++++++++

const osmLayer = new ol.layer.Tile({
  source: new ol.source.OSM(),
  visible: true,
});

const satelliteLayer = new ol.layer.Tile({
  source: new ol.source.XYZ({
    url: "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
  }),
  visible: false,
});

const tonerLayer = new ol.layer.Tile({
  source: new ol.source.XYZ({
    url: "https://tiles.stadiamaps.com/tiles/stamen_toner/{z}/{x}/{y}.png",
    attributions: "© Debashis Patra",
    maxZoom: 20,
  }),
  visible: false,
});

// +++++++++++++++++++++++++++ VECTOR LAYERS STYLES +++++++++++++++++++++++++++++++

const railwayStationStyle = new ol.style.Style({
  image: new ol.style.Circle({
    radius: 5,
    fill: new ol.style.Fill({ color: "red" }),
  }),
});

const metroStationStyle = new ol.style.Style({
  image: new ol.style.Circle({
    radius: 5,
    fill: new ol.style.Fill({ color: "green" }),
  }),
});

const railwayLineStyle = new ol.style.Style({
  stroke: new ol.style.Stroke({ color: "blue", width: 3 }),
});

const metroLineStyle = new ol.style.Style({
  stroke: new ol.style.Stroke({ color: "purple", width: 3 }),
});

// +++++++++++++++++++++++++++ VECTOR LAYER CREATOR +++++++++++++++++++++++++++++++

function createLayer(url, style) {
  return new ol.layer.Vector({
    source: new ol.source.Vector({
      url: url,
      format: new ol.format.GeoJSON(),
    }),
    style: style,
    visible: false,
  });
}

// +++++++++++++++++++++++++++ ADD VECTOR LAYERS +++++++++++++++++++++++++++++++

const railwayStationsLayer = createLayer(
  "data/railway_stations.geojson",
  railwayStationStyle,
);
const railwayLinesLayer = createLayer(
  "data/railway_lines.geojson",
  railwayLineStyle,
);
const metroStationsLayer = createLayer(
  "data/metro_stations.geojson",
  metroStationStyle,
);
const metroLinesLayer = createLayer("data/metro_lines.geojson", metroLineStyle);

// +++++++++++++++++++++++++++ MAP INITIALIZATION +++++++++++++++++++++++++++++++

const map = new ol.Map({
  target: "map",
  layers: [
    osmLayer,
    satelliteLayer,
    tonerLayer,
    railwayLinesLayer,
    railwayStationsLayer,
    metroLinesLayer,
    metroStationsLayer,
  ],

  view: new ol.View({
    center: ol.proj.fromLonLat([72.8777, 19.076]),
    zoom: 11,
  }),
  controls: ol.control
    .defaults()
    .extend([new ol.control.ScaleLine(), new ol.control.OverviewMap()]),
});

// +++++++++++++++++++++++++++ LOADER +++++++++++++++++++++++++++++++

const loader = document.getElementById("loader");

function addLoader(source) {
  source.on("featuresloadstart", () => (loader.style.display = "block"));
  source.on("featuresloadend", () => (loader.style.display = "none"));
  source.on("tileloadstart", () => (loader.style.display = "block"));
  source.on("tileloadend", () => (loader.style.display = "none"));
}

addLoader(osmLayer.getSource());
addLoader(satelliteLayer.getSource());
addLoader(railwayStationsLayer.getSource());
addLoader(metroStationsLayer.getSource());

window.addEventListener("load", () => {
  setTimeout(() => {
    map.updateSize();
  }, 200);
});

// +++++++++++++++++++++++++++ SIDEBAR TOGGLE +++++++++++++++++++++++++++++++

const sidebar = document.getElementById("sidebar");

document.getElementById("menuToggle").onclick = () => {
  sidebar.classList.toggle("closed");
  sidebar.addEventListener("transitionend", function handler(e) {
    if (e.propertyName === "flex-basis") {
      map.updateSize();
      sidebar.removeEventListener("transitionend", handler);
    }
  });
};

// +++++++++++++++++++++++++++ DROPDOWN SYSTEM +++++++++++++++++++++++++++++++

function setupDropdown(headerId, contentId) {
  const header = document.getElementById(headerId);
  const content = document.getElementById(contentId);
  const arrow = header.querySelector(".arrow");

  header.onclick = () => {
    content.classList.toggle("closed");
    arrow.textContent = content.classList.contains("closed") ? "▶" : "▼";
  };
}

setupDropdown("layerDropdown", "layerContent");
setupDropdown("basemapDropdown", "basemapContent");
setupDropdown("toolsDropdown", "toolsContent");
setupDropdown("uploadDropdown", "uploadContent");

// +++++++++++++++++++++++++++ BASEMAP SWITCH +++++++++++++++++++++++++++++++

document.querySelectorAll('input[name="basemap"]').forEach((radio) => {
  radio.onchange = function () {
    osmLayer.setVisible(this.value === "osm");
    satelliteLayer.setVisible(this.value === "satellite");
    tonerLayer.setVisible(this.value === "toner");
  };
});

// +++++++++++++++++++++++++++ DYNAMIC LEGEND BOX +++++++++++++++++++++++++++++++

const legendBox = document.getElementById("legendBox");
const legendContent = document.getElementById("legendContent");

let activeLegends = {};

function updateLegend() {
  legendContent.innerHTML = "";
  const keys = Object.keys(activeLegends);

  if (keys.length === 0) {
    legendBox.style.display = "none";
    return;
  }
  legendBox.style.display = "block";

  keys.forEach((key) => {
    const item = document.createElement("div");
    item.innerHTML = activeLegends[key];
    legendContent.appendChild(item);
  });
}

// +++++++++++++++++++++++++++ ZOOM LAYERS +++++++++++++++++++++++++++++++

function zoomToLayer(layer) {
  const source = layer.getSource();
  if (source.getFeatures().length > 0) {
    const extent = source.getExtent();
    map.getView().fit(extent, {
      duration: 800,
      padding: [50, 50, 50, 50],
    });
  } else {
    source.once("change", function () {
      if (source.getState() === "ready") {
        const extent = source.getExtent();
        map.getView().fit(extent, {
          duration: 800,
          padding: [50, 50, 50, 50],
        });
      }
    });
  }
}

// +++++++++++++++++++++++++++ LAYERS TOGGLES +++++++++++++++++++++++++++++++

function setupLayerToggle(id, layer, legendHTML) {
  document.getElementById(id).onchange = (e) => {
    layer.setVisible(e.target.checked);

    if (e.target.checked) {
      activeLegends[id] = legendHTML;
      zoomToLayer(layer);
    } else {
      delete activeLegends[id];
    }

    updateLegend();
  };
}

setupLayerToggle(
  "railwayStations",
  railwayStationsLayer,
  '<span class="dot" style="background:red"></span> Railway Stations',
);

setupLayerToggle(
  "railwayLines",
  railwayLinesLayer,
  '<span class="line" style="background:blue"></span> Railway Lines',
);

setupLayerToggle(
  "metroStations",
  metroStationsLayer,
  '<span class="dot" style="background:green"></span> Metro Stations',
);

setupLayerToggle(
  "metroLines",
  metroLinesLayer,
  '<span class="line" style="background:purple"></span> Metro Lines',
);

// +++++++++++++++++++++++++++ SEARCH +++++++++++++++++++++++++++++++

document.getElementById("searchBtn").onclick = function () {
  const input = document.getElementById("searchInput").value.trim();
  if (!input) {
    alert("Please enter a station name.");
    return;
  }

  const value = input.toLowerCase();
  let found = false;

  [railwayStationsLayer, metroStationsLayer].forEach((layer) => {
    layer.getSource().forEachFeature((feature) => {
      const name = feature.get("name");

      if (!found && name && name.toLowerCase().includes(value)) {
        const geometry = feature.getGeometry();
        const coordinates = geometry.getCoordinates();
        map.getView().animate({
          center: coordinates,
          zoom: 18,
          duration: 800,
        });
        found = true;
      }
    });
  });

  if (!found) {
    alert("Station not found.");
  }
};

// +++++++++++++++++++++++++++ POPUP SYSTEM +++++++++++++++++++++++++++++++

const popupElement = document.getElementById("popup");
const popupContent = document.getElementById("popup-content");
const popupCloser = document.getElementById("popup-closer");

const overlay = new ol.Overlay({
  element: popupElement,
  autoPan: true,
  autoPanAnimation: {
    duration: 250,
  },
});

map.addOverlay(overlay);

map.on("singleclick", function (evt) {
  const feature = map.forEachFeatureAtPixel(evt.pixel, (f) => f);

  if (!feature) {
    popupElement.style.display = "none";
    return;
  }

  const properties = feature.getProperties();
  delete properties.geometry;

  popupContent.innerHTML = "";

  Object.keys(properties).forEach((key) => {
    const row = document.createElement("div");
    row.innerHTML = `<strong>${key}:</strong> ${properties[key]}`;
    popupContent.appendChild(row);
  });

  overlay.setPosition(evt.coordinate);
  popupElement.style.display = "block";
});

popupCloser.onclick = function () {
  popupElement.style.display = "none";
  overlay.setPosition(undefined);
};

// +++++++++++++++++++++++++++ MEASUREMENT SYSTEM +++++++++++++++++++++++++++++++

const measureSource = new ol.source.Vector();
const measureLayer = new ol.layer.Vector({ source: measureSource });
map.addLayer(measureLayer);

let draw;

function addMeasure(type) {
  if (draw) map.removeInteraction(draw);

  draw = new ol.interaction.Draw({
    source: measureSource,
    type: type,
  });

  draw.on("drawend", (evt) => {
    const geom = evt.feature.getGeometry();
    let output;

    if (type === "LineString") {
      const length = ol.sphere.getLength(geom);
      output = (length / 1000).toFixed(2) + " km";
    } else {
      const area = ol.sphere.getArea(geom);
      output = (area / 1000000).toFixed(2) + " km²";
    }

    alert("Measurement: " + output);
  });

  map.addInteraction(draw);
  map.getTargetElement().style.cursor = "crosshair";
}

document.getElementById("measureDistance").onclick = () =>
  addMeasure("LineString");
document.getElementById("measureArea").onclick = () => addMeasure("Polygon");
document.getElementById("clearMeasure").onclick = () => measureSource.clear();

document.getElementById("clearMeasure").onclick = () => {
  measureSource.clear();

  if (draw) {
    map.removeInteraction(draw);
    draw = null;
  }
  map.getTargetElement().style.cursor = "";
};

// +++++++++++++++++++++++++++ DATA UPOLOAD +++++++++++++++++++++++++++++++

const uploadInput = document.getElementById("uploadFile");
const uploadedList = document.getElementById("uploadedLayersList");

let uploadedLayers = [];

uploadInput.addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (!file) return;

  const fileName = file.name;

  if (fileName.endsWith(".zip")) {
    readZipShapefile(file, fileName);
  } else if (fileName.endsWith(".geojson") || fileName.endsWith(".json")) {
    readGeoJSON(file, fileName);
  } else {
    alert("Unsupported format. Upload .zip or .geojson");
  }

  uploadInput.value = "";
});

function readZipShapefile(file, name) {
  const reader = new FileReader();
  reader.onload = function (e) {
    shp(e.target.result)
      .then(function (geojson) {
        addLayerToMap(geojson, name);
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid shapefile zip.");
      });
  };

  reader.readAsArrayBuffer(file);
}

function readGeoJSON(file, name) {
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const geojson = JSON.parse(e.target.result);
      addLayerToMap(geojson, name);
    } catch (error) {
      alert("Invalid GeoJSON file.");
    }
  };
  reader.readAsText(file);
}

function addLayerToMap(geojson, name) {
  const layer = new ol.layer.Vector({
    source: new ol.source.Vector({
      features: new ol.format.GeoJSON().readFeatures(geojson, {
        featureProjection: "EPSG:3857",
      }),
    }),
    style: new ol.style.Style({
      stroke: new ol.style.Stroke({ color: "#f97316", width: 2 }),
      fill: new ol.style.Fill({ color: "rgba(249, 116, 22, 0)" }),
    }),
  });

  map.addLayer(layer);

  const extent = layer.getSource().getExtent();
  map.getView().fit(extent, { duration: 800 });
  uploadedLayers.push({ name, layer });
  addLayerToList(name, layer);

  activeLegends[name] =
    '<span style="display:inline-block;width:12px;height:12px;background:#f97316;margin-right:6px;"></span> ' +
    name;

  updateLegend();
}

function addLayerToList(name, layer) {
  const item = document.createElement("div");
  item.className = "layer-item";

  const label = document.createElement("span");
  label.textContent = name;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";

  removeBtn.onclick = function () {
    map.removeLayer(layer);
    uploadedList.removeChild(item);

    uploadedLayers = uploadedLayers.filter((l) => l.layer !== layer);

    delete activeLegends[name];
    updateLegend();
  };

  item.appendChild(label);
  item.appendChild(removeBtn);
  uploadedList.appendChild(item);
}

// +++++++++++++++++++++++++++ DARK MODE +++++++++++++++++++++++++++++++

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeIcon.textContent = "🌞";
  } else {
    themeIcon.textContent = "🌙";
  }
};
