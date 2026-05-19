import { useCallback, useState } from "react";
import { DEFAULT_CENTER } from "../utils/constants";

export function useGeolocation() {
  const [coordinates, setCoordinates] = useState(DEFAULT_CENTER);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getLocation = useCallback(() => {
    setError("");

    if (!navigator.geolocation) {
      setError("Geolocation is not supported in this browser.");
      return Promise.resolve(DEFAULT_CENTER);
    }

    setLoading(true);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const nextCoordinates = {
            lat: Number(position.coords.latitude.toFixed(6)),
            lng: Number(position.coords.longitude.toFixed(6))
          };
          setCoordinates(nextCoordinates);
          setLoading(false);
          resolve(nextCoordinates);
        },
        () => {
          setError("Could not read location. Bengaluru center is selected.");
          setCoordinates(DEFAULT_CENTER);
          setLoading(false);
          resolve(DEFAULT_CENTER);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    });
  }, []);

  return {
    coordinates,
    setCoordinates,
    loading,
    error,
    getLocation
  };
}
