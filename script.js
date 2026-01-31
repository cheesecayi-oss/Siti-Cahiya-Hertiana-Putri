// Inisialisasi Peta - Fokus ke Kota Bekasi
const map = L.map('map').setView([-6.2383, 107.01], 11);

// --- BASEMAPS ---
const basemapOSM = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

const baseMapGoogleSatellite = L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}/{y}&z={z}', {
    attribution: '© Google Maps'
});

const baseMapGoogleTerrain = L.tileLayer('https://mt1.google.com/vt/lyrs=p&x={x}/{y}&z={z}', {
    attribution: '© Google Maps'
});

// Fitur Tambahan
map.addControl(new L.Control.Fullscreen());
L.control.locate().addTo(map);

/* --- LOAD DATA GEOJSON --- */

// 1. Layer Kabupaten (Biru Tebal)
const kabupatenLayer = L.geoJSON(null, {
    style: { color: "#005f99", weight: 4, fillOpacity: 0, opacity: 0.8 },
    onEachFeature: function (feature, layer) {
        layer.bindPopup("<b>Wilayah: </b>" + (feature.properties.nm_dati2 || "Kab. Bekasi"));
    }
});
$.getJSON("asset/32.16_Bekasi.geojson", function (data) {
    kabupatenLayer.addData(data).addTo(map);
});

// 2. Layer Kecamatan (Hijau)
const kecamatanLayer = L.geoJSON(null, {
    style: { color: "#28a745", weight: 2, fillOpacity: 0.1 },
    onEachFeature: function (feature, layer) {
        layer.bindPopup("<b>Kecamatan: </b>" + feature.properties.nm_kecamatan);
    }
});
$.getJSON("asset/32.16_kecamatan.geojson", function (data) {
    kecamatanLayer.addData(data);
});

// 3. Layer Kelurahan (Merah Putus-putus)
const kelurahanLayer = L.geoJSON(null, {
    style: { color: "#dc3545", weight: 1, fillOpacity: 0.2, dashArray: '3, 5' },
    onEachFeature: function (feature, layer) {
        layer.bindPopup("<b>Kelurahan: </b>" + feature.properties.nm_kelurahan);
    }
});
$.getJSON("asset/32.16_kelurahan.geojson", function (data) {
    kelurahanLayer.addData(data);
});

/* --- KONTROL LAYER --- */
const baseMaps = {
    "OpenStreetMap": basemapOSM,
    "Google Satellite": baseMapGoogleSatellite,
    "Google Terrain": baseMapGoogleTerrain
};

const overlayMaps = {
    "Batas Kabupaten": kabupatenLayer,
    "Batas Kecamatan": kecamatanLayer,
    "Batas Kelurahan": kelurahanLayer
};

L.control.layers(baseMaps, overlayMaps, { collapsed: false }).addTo(map);

// Legenda
const legend = L.control({ position: "bottomright" });
legend.onAdd = function () {
    let div = L.DomUtil.create("div", "legend");
    div.innerHTML = `
        <h4 style="margin-top:0">Legenda Administrasi</h4>
        <div><i style="background: #005f99; width: 18px; height: 4px; display: inline-block; margin-right: 5px;"></i> Batas Kabupaten</div>
        <div><i style="background: #28a745; width: 18px; height: 18px; display: inline-block; margin-right: 5px; opacity: 0.5;"></i> Batas Kecamatan</div>
        <div><i style="border-top: 2px dashed #dc3545; width: 18px; height: 2px; display: inline-block; margin-right: 5px;"></i> Batas Kelurahan</div>
    `;
    return div;
};
legend.addTo(map);