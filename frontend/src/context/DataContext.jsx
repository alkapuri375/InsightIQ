import { createContext, useEffect, useState } from "react";
import { saveDataset, loadDataset } from "../utils/storage";

export const DataContext = createContext();

export function DataProvider({ children }) {

  const savedData = loadDataset();

  const [preview, setPreview] = useState(savedData?.preview || []);
  const [summary, setSummary] = useState(savedData?.summary || null);
  const [numericColumns, setNumericColumns] = useState(
    savedData?.numericColumns || []
  );

  useEffect(() => {
    saveDataset({
      preview,
      summary,
      numericColumns,
    });
  }, [preview, summary, numericColumns]);

  return (
    <DataContext.Provider
      value={{
        preview,
        setPreview,

        summary,
        setSummary,

        numericColumns,
        setNumericColumns,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}