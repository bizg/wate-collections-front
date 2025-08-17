import { useState, type FormEvent } from "react";
import { wasteApi } from "../api/waste.api";
import Button from "../components/Button";
import Input from "../components/Input";

export default function WasteRequestForm() {
  const [wasteType, setWasteType] = useState("");
  const [estimatedWeight, setEstimatedWeight] = useState("");
  const [frequency, setFrequency] = useState("");
  const [preferredPickupDate, setPreferredPickupDate] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [ok, setOk] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null); 

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setOk(null);
    setError(null);
    try { 
      await wasteApi.create({
        wasteType: wasteType as any,
        estimatedWeight: Number(estimatedWeight),
        frequency: frequency as any,
        preferredPickupDate,
        pickupAddress,
        additionalNotes,
      } as any);
      setOk("Solicitud enviada correctamente");
      setWasteType("");
      setEstimatedWeight("");
      setFrequency("");
      setPreferredPickupDate("");
      setPickupAddress("");
      setAdditionalNotes("");
    } catch (err: any) {
      setError(err.message || "No se pudo enviar");
    }
  };

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">
        Solicitar Recolección de Residuos
      </h2>
      <form onSubmit={onSubmit} className="space-y-3 max-w-2xl">
        <label className="block space-y-1">
          <span className="text-sm text-gray-700">Tipo de Residuos</span>
          <select
            className="input"
            value={wasteType}
            onChange={(e) => setWasteType(e.target.value)}
            required
          >
            <option value="" disabled>
              Seleccione un tipo
            </option>
            <option value="plastic">Plástico</option>
            <option value="paper">Papel</option>
            <option value="glass">Vidrio</option>
            <option value="organic">Orgánico</option>
            <option value="e-waste">Residuos electrónicos</option>
            <option value="other">Otro</option>
          </select>
        </label>
        <Input
          label="Peso Estimado (kg)"
          placeholder="Ej: 10"
          value={estimatedWeight}
          onChange={(e) => setEstimatedWeight(e.target.value)}
          required
        />
        <label className="block space-y-1">
          <span className="text-sm text-gray-700">Frecuencia</span>
          <select
            className="input"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            required
          >
            <option value="" disabled>
              Seleccione una frecuencia
            </option>
            <option value="unique">Única</option>
            <option value="daily">Diaria</option>
            <option value="weekly">Semanal</option>
            <option value="biweekly">Cada 2 semanas</option>
            <option value="monthly">Mensual</option>
          </select>
        </label>
        <Input
          label="Fecha Preferida"
          type="datetime-local"
          value={preferredPickupDate}
          onChange={(e) => setPreferredPickupDate(e.target.value)}
          required
        />
        <Input
          label="Dirección de Recolección"
          placeholder="Ingresa tu dirección completa"
          value={pickupAddress}
          onChange={(e) => setPickupAddress(e.target.value)}
          required
        />
        <label className="block space-y-1">
          <span className="text-sm text-gray-700">
            Notas Adicionales (Opcional)
          </span>
          <textarea
            className="input h-28 resize-y"
            value={additionalNotes}
            onChange={(e) => setAdditionalNotes(e.target.value)}
            placeholder="Cualquier instrucción especial para el recolector"
          ></textarea>
        </label>

        {ok && <div className="text-green-600 text-sm">{ok}</div>}
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <Button type="submit">Enviar Solicitud</Button>
      </form>
    </div>
  );
}
