import { useEffect, useState } from "react";
import { wasteApi } from "../api/waste.api";
import type { WasteRequest } from "../types";

export default function WasteRequestsList() {
  const [items, setItems] = useState<WasteRequest[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    wasteApi
      .list()
      .then(setItems)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Mis Solicitudes</h2>
      {error && <div className="text-red-600">{error}</div>}
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2 pr-4">Tipo</th>
              <th className="py-2 pr-4">Peso (kg)</th>
              <th className="py-2 pr-4">Fecha preferida</th>
              <th className="py-2 pr-4">Dirección</th>
              <th className="py-2 pr-4">Frecuencia</th>
              <th className="py-2 pr-4">Próxima recolección</th>
              <th className="py-2 pr-4">Notas</th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id} className="border-t">
                <td className="py-2 pr-4 capitalize">{i.wasteType}</td>
                <td className="py-2 pr-4">{i.estimatedWeight}</td>
                <td className="py-2 pr-4">
                  {new Date(i.preferredPickupDate).toLocaleString()}
                </td>
                <td className="py-2 pr-4">{i.pickupAddress}</td>
                <td className="py-2 pr-4">{i.frequency || "-"}</td>
                <td className="py-2 pr-4">
                  {i.frequency === 'unique' ? "-" : (i.nextPickupDate ? new Date(i.nextPickupDate).toLocaleString() : "-")}
                </td>
                <td className="py-2 pr-4">{i.additionalNotes || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
