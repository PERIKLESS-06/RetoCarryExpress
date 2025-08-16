
import React, { useState } from 'react';
import { Alert } from 'react-native';
import { YStack, XStack, Input, Button, Text, Theme } from 'tamagui';
import { WebView } from 'react-native-webview';

const MAPBOX_TOKEN = 'pk.eyJ1IjoiZGFuMDYyMDAzIiwiYSI6ImNtZWQ0YW1pOTA1eTUya29wbXkyYWp3dm0ifQ.Z2TTqlZZG_Qn2-N8Hx8R5g';

// Función para generar HTML dinámico con una ruta (array de puntos)
function getMapHtml({ points, mapboxToken }) {
  const center = points[0];
  return `<!DOCTYPE html>
<html>
<head>
  <meta name='viewport' content='width=device-width, initial-scale=1.0'>
  <style>body,html,#map{margin:0;padding:0;height:100%;width:100%;}</style>
  <script src='https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.js'></script>
  <link href='https://api.mapbox.com/mapbox-gl-js/v2.15.0/mapbox-gl.css' rel='stylesheet' />
</head>
<body>
  <div id='map'></div>
  <script>
    mapboxgl.accessToken = '${mapboxToken}';
    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [${center.lng}, ${center.lat}],
      zoom: 13
    });
    // Marcadores arrastrables
    const markers = [];
    const points = ${JSON.stringify(points)};
    points.forEach((p, i) => {
      const marker = new mapboxgl.Marker({color: i === 0 ? 'red' : 'blue', draggable: true})
        .setLngLat([p.lng, p.lat])
        .setPopup(new mapboxgl.Popup().setText(p.label || 'Punto ' + (i+1)))
        .addTo(map);
      marker.on('dragend', function() {
        const lngLat = marker.getLngLat();
        window.ReactNativeWebView && window.ReactNativeWebView.postMessage(JSON.stringify({ idx: i, lat: lngLat.lat, lng: lngLat.lng }));
      });
      markers.push(marker);
    });
    async function getRoute() {
      var coords = markers.map(m => m.getLngLat().lng + ',' + m.getLngLat().lat).join(';');
      var url = 'https://api.mapbox.com/directions/v5/mapbox/driving/' + coords + '?geometries=geojson&access_token=' + mapboxgl.accessToken;
      const response = await fetch(url);
      const data = await response.json();
      const route = data.routes[0].geometry;
      if (map.getSource('route')) map.removeLayer('route'), map.removeSource('route');
      map.addSource('route', {
        'type': 'geojson',
        'data': {
          'type': 'Feature',
          'properties': {},
          'geometry': route
        }
      });
      map.addLayer({
        'id': 'route',
        'type': 'line',
        'source': 'route',
        'layout': {
          'line-join': 'round',
          'line-cap': 'round'
        },
        'paint': {
          'line-color': '#1976D2',
          'line-width': 5
        }
      });
    }
    map.on('load', getRoute);
    // Actualizar ruta al mover marcador
    markers.forEach(m => m.on('dragend', getRoute));
  </script>
</body>
</html>`;
}


// Estado para direcciones y puntos
function MapScreen() {
  const [inputs, setInputs] = useState([
    { value: '', label: 'Dirección A' },
    { value: '', label: 'Dirección B' },
  ]);
  const [points, setPoints] = useState([
    { lat: 4.710989, lng: -74.072090, label: 'A' },
    { lat: 4.700, lng: -74.062, label: 'B' },
  ]);

  // Eliminar punto manual (solo los agregados manualmente, no los de direcciones)
  const removeManualPoint = idx => {
    if (idx < inputs.length) return; // Solo permite borrar los manuales
    setPoints(points.filter((_, i) => i !== idx));
  };
  // Agregar un nuevo input
  const addInput = () => {
    setInputs([...inputs, { value: '', label: `Dirección ${String.fromCharCode(65 + inputs.length)}` }]);
  };

  // Eliminar input (mínimo 2)
  const removeInput = idx => {
    if (inputs.length <= 2) return;
    setInputs(inputs.filter((_, i) => i !== idx));
  };
  const [loading, setLoading] = useState(false);

  // Geocodificar direcciones usando Mapbox
  async function geocodeAddress(address) {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${MAPBOX_TOKEN}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.features && data.features.length > 0) {
      const [lng, lat] = data.features[0].center;
      return { lat, lng };
    }
    return null;
  }

  // Al enviar, geocodifica y actualiza puntos
  const handleRoute = async () => {
    setLoading(true);
    try {
      const results = await Promise.all(inputs.map(i => geocodeAddress(i.value)));
      if (results.some(r => !r)) {
        Alert.alert('Error', 'No se pudo encontrar una de las direcciones.');
        setLoading(false);
        return;
      }
      setPoints(results.map((p, idx) => ({ ...p, label: String.fromCharCode(65 + idx) })));
    } catch (e) {
      Alert.alert('Error', 'Ocurrió un error al buscar las direcciones.');
    }
    setLoading(false);
  };

  return (
    <Theme name="light">
      <YStack f={1} bg="$background">
        {/* Panel Tamagui flotante */}
        <YStack
          position="absolute"
          top={30}
          left={0}
          right={0}
          mx={16}
          bg="$backgroundStrong"
          borderRadius={18}
          padding={18}
          elevation={8}
          zIndex={10}
          shadowColor="#000"
          shadowOffset={{ width: 0, height: 4 }}
          shadowOpacity={0.18}
          shadowRadius={12}
          gap={10}
        >
          <Text fontWeight="700" fontSize={22} color="$blue10" mb={2} letterSpacing={0.5}>Planifica tu ruta</Text>
          {inputs.map((input, idx) => (
            <XStack key={idx} ai="center" gap={8}>
              <Input
                flex={1}
                size="$4"
                borderRadius={12}
                px={12}
                py={12}
                fontSize={16}
                placeholder={input.label}
                value={input.value}
                onChangeText={text => {
                  const arr = [...inputs];
                  arr[idx].value = text;
                  setInputs(arr);
                }}
                autoCapitalize="none"
                autoCorrect={false}
                color="$color"
                placeholderTextColor="$gray8"
                bg="$background"
              />
              {inputs.length > 2 && (
                <Button
                  chromeless
                  onPress={() => removeInput(idx)}
                  size="$4"
                  color="$red10"
                  circular
                  px={0}
                  py={0}
                  fontSize={22}
                >
                  ×
                </Button>
              )}
            </XStack>
          ))}
          <XStack gap={8} mb={2}>
            <Button
              theme="active"
              borderRadius={10}
              px={18}
              py={10}
              onPress={addInput}
            >
              + Dirección
            </Button>
            <Button
              theme={loading ? "gray" : "green"}
              borderRadius={10}
              px={18}
              py={10}
              disabled={loading}
              onPress={handleRoute}
            >
              {loading ? 'Buscando...' : 'Ver ruta'}
            </Button>
          </XStack>
          <Text fontSize={13} color="$gray10" mb={1}>Ejemplo: Calle 80 #10-20, Bogotá</Text>
          <Text fontSize={13} color="$gray10" mb={1}>Puedes agregar más puntos para rutas con paradas.</Text>
        </YStack>
        <WebView
          originWhitelist={["*"]}
          source={{ html: getMapHtml({ points, mapboxToken: MAPBOX_TOKEN }) }}
          style={{ flex: 1 }}
          onMessage={event => {
            try {
              const data = JSON.parse(event.nativeEvent.data);
              if (typeof data.idx === 'number' && typeof data.lat === 'number' && typeof data.lng === 'number') {
                setPoints(prev => prev.map((p, i) => i === data.idx ? { ...p, lat: data.lat, lng: data.lng } : p));
              }
            } catch {}
          }}
        />
      </YStack>
    </Theme>
  );
}
export default MapScreen;
