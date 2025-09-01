
// export default AppDownload;
import React, { useEffect, useRef } from 'react';
import "./AppDownload.css";
import { assets } from '../../../frontend_assets/assets';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const AppDownload = () => {
  const mapContainerRef = useRef(null); // Reference for the map container

  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoidGFubWF5NzUiLCJhIjoiY201YXUyMmQ1NDBsbzJqcjBjMGkxOHJpdCJ9.J3fSLLAQQaZz9VWkCOEKtQ';
    
    // Initialize the map
    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [74.134544, 18.491005], // Default center
      zoom: 9,
    });

    // List of marker locations (Longitude, Latitude)
    const locations = [
      { lng: 74.134544, lat: 18.491005,color: "red", title: "Uruli kanchan" },
      { lng: 73.941666, lat:18.496668,  color: "red", title: "Hadpsar" },
      { lng: 74.031715, lat:18.344749 , color: "red", title: "Saswad" },
      { lng:  74.578888, lat: 18.463057, color: "red", title: "Daund" },
    ];

    // Loop through locations and add markers with hover effect
    locations.forEach(location => {
      const marker = new mapboxgl.Marker({ color: location.color })
        .setLngLat([location.lng, location.lat])
        .addTo(map);

      // Create a popup for hover
      const popup = new mapboxgl.Popup({
        closeButton: false,
        closeOnClick: false
      }).setText(location.title);

      // Show popup on hover
      marker.getElement().addEventListener('mouseenter', () => {
        popup.setLngLat([location.lng, location.lat]).addTo(map);
      });

      // Hide popup when mouse leaves
      marker.getElement().addEventListener('mouseleave', () => {
        popup.remove();
      });
    });

    return () => map.remove(); // Cleanup on component unmount
  }, []);
  
  return(
  <div  className='head' id="Our-Stores">
    <h2 className='title'>Our Stores</h2>
   <div className="border"ref={mapContainerRef} 
   style={{ width: '100%', height: '400px' }} />
   </div>
  )
};

export default AppDownload;
