"use client";
import { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

const MapRender = () => {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markerRef = useRef(null);
    const [lat, setLat] = useState(37.7749);
    const [lng, setLng] = useState(-122.4194);
    const [zoom, setZoom] = useState(10);

    useEffect(() => {
        const loader = new Loader({
            apiKey: 'AIzaSyAX9r5zG2okA3dEEozRtu5ug9GelDpUrvg',
            version: 'weekly',
        });

        loader.load().then(() => {
            mapInstanceRef.current = new google.maps.Map(mapRef.current, {
                center: { lat, lng },
                zoom
            });

            markerRef.current = new google.maps.Marker({
                position: { lat, lng },
                map: mapInstanceRef.current,
                title: "Selected Location"
            });
            mapInstanceRef.current.addListener("click", (e) => {
                const newLat = e.latLng.lat();
                const newLng = e.latLng.lng();

                setLat(newLat); // state update
                setLng(newLng);

                if (markerRef.current) {
                    markerRef.current.setPosition({ lat: newLat, lng: newLng });
                } else {
                    markerRef.current = new google.maps.Marker({
                        position: { lat: newLat, lng: newLng },
                        map: mapInstanceRef.current,
                    });
                }
            });




        });
    }, []);

    useEffect(() => {
        if (mapInstanceRef.current) {
            mapInstanceRef.current.setCenter({ lat, lng });
            mapInstanceRef.current.setZoom(zoom);


            // if (markerRef.current) {
            //     markerRef.current.setPosition({ lat, lng });
            // } else {
            //     markerRef.current = new google.maps.Marker({
            //         position: { lat, lng },
            //         map: mapInstanceRef.current,
            //     });
            // }

            if (markerRef.current) {
                markerRef.current.setPosition({ lat, lng });
            }
        }
    }, [lat, lng, zoom]);

    return (
        <div>
            <div style={{ marginBottom: '10px' }}>
                <select value={lat} onChange={(e) => setLat(parseFloat(e.target.value))}>
                    <option value={37.7749}>San Francisco (37.7749)</option>
                    <option value={40.7128}>New York (40.7128)</option>
                    <option value={34.0522}>Los Angeles (34.0522)</option>
                </select>
                <select value={lng} onChange={(e) => setLng(parseFloat(e.target.value))} style={{ marginLeft: '10px' }}>
                    <option value={-122.4194}>San Francisco (-122.4194)</option>
                    <option value={-74.0060}>New York (-74.0060)</option>
                    <option value={-118.2437}>Los Angeles (-118.2437)</option>
                </select>
                <select value={zoom} onChange={(e) => setZoom(parseInt(e.target.value))} style={{ marginLeft: '10px' }}>
                    <option value={8}>Zoom 8</option>
                    <option value={10}>Zoom 10</option>
                    <option value={12}>Zoom 12</option>
                    <option value={15}>Zoom 15</option>
                </select>
            </div>
            <div ref={mapRef} style={{ width: '100%', height: '400px' }} />
        </div>
    );
}

export default MapRender;