mapboxgl.accessToken = mapToken;

if (!Array.isArray(coordinates) || coordinates.length !== 2) {
    coordinates = [72.8777, 19.0760];
}

console.log(coordinates);

const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 15
});

const marker = new mapboxgl.Marker({
    color: "red"
})
.setLngLat(coordinates)
.setPopup(
    new mapboxgl.Popup({ offset: 25 })
        .setHTML(`<h3 class="map-title">${title}</h3>`)
    )
.addTo(map);



