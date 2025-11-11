import { useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";

export function useApi(initialUrl = "", initialOptions = {}, immediate = false) {
  const [url, setUrl] = useState(initialUrl);
  const [options, setOptions] = useState(initialOptions);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const controllerRef = useRef(null);

  const execute = useCallback(
    async (customUrl = url, customOptions = options) => {
      setLoading(true);
      setError(null);
      setData(null);

    
      if (controllerRef.current) {
        controllerRef.current.abort();
      }

      controllerRef.current = new AbortController();

      try {
        const response = await axios({
          url: customUrl,
          method: customOptions.method || "GET",
          ...customOptions, 
          signal: controllerRef.current.signal,
        });

        setData(response.data);
        return { data: response.data, success: true };
      } catch (err) {
      
        if (axios.isCancel(err)) {
          console.log('Request canceled:', err.message);
          return { error: "Request canceled", success: false };
        } else {
          const errorMessage = err.response?.data?.message || err.message || "Unknown error occurred";
          setError(errorMessage);
          console.error('API Error:', errorMessage);
          return { error: errorMessage, success: false };
        }
      } finally {
        setLoading(false);
      }
    },
    [url, options]
  );

  
  useEffect(() => {
    if (immediate && url) {
      execute();
    }
  }, [immediate, url, execute]);

 
  useEffect(() => {
    return () => {
      if (controllerRef.current) {
        controllerRef.current.abort();
      }
    };
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    error,
    loading,
    execute,
    setUrl,
    setOptions,
    reset,
  };
}

export function useGet(url, options = {}, immediate = true) {
  return useApi(url, { ...options, method: "GET" }, immediate);
}

export function usePost(url, options = {}, immediate = false) {
  return useApi(url, { ...options, method: "POST" }, immediate);
}

export function usePut(url, options = {}, immediate = false) {
  return useApi(url, { ...options, method: "PUT" }, immediate);
}

export function useDelete(url, options = {}, immediate = false) {
  return useApi(url, { ...options, method: "DELETE" }, immediate);
}