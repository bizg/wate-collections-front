import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { WasteRequest } from "../types";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function Report() {
  const [registros, setRegistros] = useState<WasteRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api<WasteRequest[]>("/waste-requests");
        setRegistros(data);
      } catch (err: any) {
        console.error("Error cargando registros:", err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const exportToExcel = () => {
    // Convertir datos a un arreglo plano
    const data = registros.map(r => ({
      ID: r.id,
      Peso: r.estimatedWeight,
      Tipo: r.wasteType,
      Frecuencia: r.frequency,
      Direccion: r.pickupAddress,
      Notas: r.additionalNotes,
    }));

    // Crear hoja de Excel
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reporte Usuarios");

    // Guardar archivo
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "Reporte_WE.xlsx");
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Reporte de Usuarios</h2>
      <button 
        //onClick={exportCSV} 
        onClick={exportToExcel} 
        className="px-4 py-2 bg-green-600 text-white rounded-lg mb-3"
      >
        Descargar Excel
      </button>

      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Peso</th>
            <th className="border px-2 py-1">Tipo</th>
            <th className="border px-2 py-1">Frecuencia</th>
            <th className="border px-2 py-1">Dirección</th>
            <th className="border px-2 py-1">Notas</th>
          </tr>
        </thead>
        <tbody>
          {registros.map(r => (
            <tr key={r.id}>
              <td className="border px-2 py-1">{r.id}</td>
              <td className="border px-2 py-1">{r.estimatedWeight}</td>
              <td className="border px-2 py-1">{r.wasteType}</td>
              <td className="border px-2 py-1">{r.frequency}</td>
              <td className="border px-2 py-1">{r.pickupAddress}</td>
              <td className="border px-2 py-1">{r.additionalNotes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
