import { useState, useEffect } from "react";
import { loadPyodide, type PyodideInterface } from "pyodide";

export function usePyodide() {
  const [pyodide, setPyodide] = useState<PyodideInterface | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initPyodide = async () => {
      try {
        setIsLoading(true);
        const pyodideModule = await loadPyodide();
        setPyodide(pyodideModule);
        setError(null);
      } catch (err) {
        setError(`Error al cargar Pyodide: ${err}`);
      } finally {
        setIsLoading(false);
      }
    };
    initPyodide();
  }, []);

  return { pyodide, isLoading, error };
}
