import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Platform, Image, Text } from 'react-native';
import MapView, { Marker, Polyline, } from 'react-native-maps';
import axios from 'axios';
import colors from '../../../../assets/constants/colors';

const GOOGLE_MAPS_API_KEY = 'AIzaSyDuWNleYmXFs3m339iEWAiQfgQJVm9BNIE'; // Replace with your API Key

const MapScreen = () => {
  const [routeCoordinates, setRouteCoordinates] = useState([]);
  const [region, setRegion] = useState({
    latitude: 47.6681,
    longitude: -122.3131,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });
  useEffect(() => {
    const hardcodedRoute = [
      { latitude: 47.6801, longitude: -122.3201 },
      { latitude: 47.6750, longitude: -122.3150 },
      { latitude: 47.6700, longitude: -122.3100 },
      { latitude: 47.6650, longitude: -122.3050 },
      { latitude: 47.6624, longitude: -122.3000 },
    ];

    setRouteCoordinates(hardcodedRoute);
  }, []);


  const source = {
    latitude: 47.6801,
    longitude: -122.3201,
    title: 'Maple Leaf Reservoir Park',
  };

  const destination = {
    latitude: 47.6624,
    longitude: -122.3000,
    title: 'Apple University Village',
  };

  // const getRoute = async () => {
  //   try {
  //     const response = await axios.post(
  //       `https://routes.googleapis.com/directions/v2:computeRoutes`, // New Routes API endpoint
  //       {
  //         origin: {
  //           location: {
  //             latLng: {
  //               latitude: source.latitude,
  //               longitude: source.longitude,
  //             },
  //           },
  //         },
  //         destination: {
  //           location: {
  //             latLng: {
  //               latitude: destination.latitude,
  //               longitude: destination.longitude,
  //             },
  //           },
  //         },
  //         travelMode: "DRIVE", // Can be WALK, BICYCLE, TRANSIT
  //         routingPreference: "TRAFFIC_AWARE",
  //         computeAlternativeRoutes: false,
  //         polylineEncoding: "ENCODED_POLYLINE",
  //       },
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //           "X-Goog-Api-Key": GOOGLE_MAPS_API_KEY,
  //           "X-Goog-FieldMask": "routes.polyline.encodedPolyline",
  //         },
  //       }
  //     );

  //     if (response.data.routes.length > 0) {
  //       const encodedPolyline = response.data.routes[0].polyline.encodedPolyline;
  //       const decodedCoordinates = decodePolyline(encodedPolyline);
  //       setRouteCoordinates(decodedCoordinates);
  //     } else {
  //       console.error("No routes found!");
  //     }
  //   } catch (error) {
  //     console.error("Error fetching route:", error);
  //   }
  // };


  const decodePolyline = (encoded) => {
    let points = [];
    let index = 0, lat = 0, lng = 0;

    while (index < encoded.length) {
      let shift = 0, result = 0;
      let b;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlat = ((result & 1) ? ~(result >> 1) : (result >> 1));
      lat += dlat;

      shift = 0;
      result = 0;
      do {
        b = encoded.charCodeAt(index++) - 63;
        result |= (b & 0x1f) << shift;
        shift += 5;
      } while (b >= 0x20);
      let dlng = ((result & 1) ? ~(result >> 1) : (result >> 1));
      lng += dlng;

      points.push({ latitude: lat / 1e5, longitude: lng / 1e5 });
    }
    return points;
  };


  const carMarkers = [
    { id: 1, latitude: 47.6785, longitude: -122.3101 },
    { id: 2, latitude: 47.6710, longitude: -122.3150 },
    { id: 3, latitude: 47.6765, longitude: -122.3050 },
  ];
 
  const mapStyle = [
    {
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#f5f5f5"
        }
      ]
    },
    {
      "elementType": "labels.icon",
      "stylers": [
        {
          "visibility": "off"
        }
      ]
    },
    {
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#616161"
        }
      ]
    },
    {
      "elementType": "labels.text.stroke",
      "stylers": [
        {
          "color": "#f5f5f5"
        }
      ]
    },
    {
      "featureType": "administrative.land_parcel",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#bdbdbd"
        }
      ]
    },
    {
      "featureType": "poi",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#e8eaed"
        }
      ]
    },
    {
      "featureType": "poi.park",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#d5e6d1"
        }
      ]
    },
    {
      "featureType": "poi.park",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#9e9e9e"
        }
      ]
    },
    {
      "featureType": "road",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#ffffff"
        }
      ]
    },
    {
      "featureType": "road.arterial",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#757575"
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#dadada"
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#616161"
        }
      ]
    },
    {
      "featureType": "road.local",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#9e9e9e"
        }
      ]
    },
    {
      "featureType": "transit.line",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#e5e5e5"
        }
      ]
    },
    {
      "featureType": "transit.station",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#eeeeee"
        }
      ]
    },
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#b0d3f1"
        }
      ]
    },
    {
      "featureType": "water",
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "color": "#9e9e9e"
        }
      ]
    }
  ];


  return (
    <View style={styles.container}>
      <MapView
         style={styles.map}
         initialRegion={region}
         showsUserLocation={true}
         followsUserLocation={true}
         mapType="standard"
         showsPointsOfInterest={false}
         showsBuildings={false}
         showsTraffic={false}
         showsIndoors={false}
         showsCompass={false}
      >

        <Marker coordinate={source}>
          <View style={styles.markerContainer}>
            <View style={styles.markerLabel}>
              <Text style={styles.markerText}>{source.title}</Text>
            </View>
            <View style={styles.blueCircle} />
          </View>
        </Marker>

        <Marker coordinate={destination}>
          <View style={styles.markerContainer}>
            <View style={styles.markerLabel}>
              <Text style={styles.markerText}>{destination.title}</Text>
            </View>
            <View style={styles.blueCircle} />
          </View>
        </Marker>

        {routeCoordinates.length > 0 && (
          <Polyline
            coordinates={routeCoordinates}
            strokeColor={colors.darkCyan}
            strokeWidth={5}
          />
        )}

        {carMarkers.map((car) => (
          <Marker key={car.id} coordinate={car}>
            <Image
              source={require('../../../../assets/images/car.png')}
            />
          </Marker>
        ))}
      </MapView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  markerContainer: {
    alignItems: "center",
  },
  markerLabel: {
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 15,
    borderRadius: 12,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  markerText: {
    fontSize: 14,
    fontWeight: "bold",
    color: colors.black,
  },
  blueCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.darkCyan,
    borderWidth: 3,
    borderColor: colors.white,
    marginTop: 5,
  },
});


export default MapScreen;
