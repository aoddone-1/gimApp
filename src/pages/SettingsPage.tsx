import { useState, useRef } from "react";
import { Download, Upload, Trash2, Info, Shield, Moon } from "lucide-react";
import { exportData, importData, clearSeedData, getSessions } from "../store";

export default function SettingsPage() {
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sessions = getSessions();

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ironlog-backup-${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setImportStatus("✅ Backup exportado correctamente");
    setTimeout(() => setImportStatus(null), 3000);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importData(content);
      if (success) {
        setImportStatus("✅ Datos importados correctamente");
        setTimeout(() => {
          setImportStatus(null);
          window.location.reload();
        }, 1500);
      } else {
        setImportStatus("❌ Error: archivo inválido");
        setTimeout(() => setImportStatus(null), 3000);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleClearData = () => {
    clearSeedData();
    setShowConfirmClear(false);
    setImportStatus("🗑️ Datos borrados. Recargando...");
    setTimeout(() => window.location.reload(), 1000);
  };

  return (
    <div className="flex flex-col safe-top min-h-full">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <h1 className="text-2xl font-bold mb-1">Ajustes</h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Configuración y datos
        </p>
      </div>

      <div className="px-4 pb-4 space-y-4">
        {/* App info */}
        <div className="card flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center glow-accent" style={{ background: "var(--accent-glow)", border: "1px solid rgba(0,230,118,0.2)" }}>
            <Moon size={28} color="var(--accent)" />
          </div>
          <div>
            <h2 className="text-lg font-bold">IronLog</h2>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>v1.0.0 • PWA Fitness Tracker</p>
          </div>
        </div>

        {/* Stats summary */}
        <div className="card">
          <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Info size={14} style={{ color: "var(--text-tertiary)" }} /> Resumen de Datos
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>{sessions.length}</span>
              <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Entrenamientos</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tabular-nums" style={{ color: "var(--accent)" }}>
                {sessions.reduce((acc, s) => acc + s.exercises.length, 0)}
              </span>
              <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Ejercicios totales</span>
            </div>
          </div>
        </div>

        {/* Backup section */}
        <div className="card space-y-3">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Shield size={14} style={{ color: "var(--text-tertiary)" }} /> Respaldo de Datos
          </h3>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Exporta tus datos como archivo JSON para mantener una copia de seguridad, o importa datos desde un archivo previo.
          </p>

          <div className="flex gap-2">
            <button onClick={handleExport} className="btn-secondary flex-1 flex items-center justify-center gap-2">
              <Download size={16} /> Exportar
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <Upload size={16} /> Importar
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />

          {importStatus && (
            <div className="animate-slide-up text-center py-2 px-3 rounded-xl text-sm" style={{ background: "var(--bg-elevated)" }}>
              {importStatus}
            </div>
          )}
        </div>

        {/* Danger zone */}
        <div className="card" style={{ borderColor: "rgba(255,59,48,0.2)" }}>
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-2" style={{ color: "var(--danger)" }}>
            <Trash2 size={14} /> Zona de Peligro
          </h3>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>
            Elimina todos los datos de entrenamiento. Esta acción no se puede deshacer.
          </p>

          {showConfirmClear ? (
            <div className="animate-scale-in space-y-2">
              <p className="text-sm font-medium" style={{ color: "var(--danger)" }}>
                ¿Estás seguro? Se borrarán TODOS los datos.
              </p>
              <div className="flex gap-2">
                <button onClick={() => setShowConfirmClear(false)} className="btn-secondary flex-1">
                  Cancelar
                </button>
                <button
                  onClick={handleClearData}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm"
                  style={{ background: "var(--danger)", color: "white" }}
                >
                  Sí, borrar todo
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowConfirmClear(true)}
              className="w-full py-3 rounded-xl text-sm font-medium transition-all-smooth"
              style={{ border: "1px solid rgba(255,59,48,0.3)", color: "var(--danger)" }}
            >
              Borrar todos los datos
            </button>
          )}
        </div>

        {/* PWA install hint */}
        <div className="card" style={{ background: "var(--accent-glow)", borderColor: "rgba(0,230,118,0.2)" }}>
          <h3 className="text-sm font-semibold mb-2" style={{ color: "var(--accent)" }}>
            📱 Instalar como App
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            Abre esta página en <strong>Chrome</strong> en tu Android → toca los 3 puntos (⋮) → "Agregar a pantalla principal". 
            ¡Se instalará como una app nativa y funcionará 100% offline!
          </p>
        </div>

        {/* Footer */}
        <div className="text-center py-4">
          <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
            Hecho con 💪 para tu progreso
          </p>
        </div>
      </div>
    </div>
  );
}
