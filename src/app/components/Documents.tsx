import { FileText, File, Image, Download, Search, Folder } from 'lucide-react';

const folders = [
  { name: 'Planos', count: 45, icon: FileText },
  { name: 'Especificaciones', count: 28, icon: FileText },
  { name: 'Permisos', count: 12, icon: File },
  { name: 'Reportes', count: 156, icon: FileText },
  { name: 'Fotos', count: 248, icon: Image },
  { name: 'Contratos', count: 8, icon: File },
];

const recentDocs = [
  {
    name: 'Especificaciones Instalaciones Eléctricas.pdf',
    type: 'PDF',
    size: '2.4 MB',
    modified: '2026-05-28',
    folder: 'Especificaciones',
  },
  {
    name: 'Plano Estructural Nivel 3.dwg',
    type: 'DWG',
    size: '15.8 MB',
    modified: '2026-05-27',
    folder: 'Planos',
  },
  {
    name: 'Reporte Diario 28-05-2026.pdf',
    type: 'PDF',
    size: '1.2 MB',
    modified: '2026-05-28',
    folder: 'Reportes',
  },
  {
    name: 'Permiso Construcción Ampliación.pdf',
    type: 'PDF',
    size: '845 KB',
    modified: '2026-05-25',
    folder: 'Permisos',
  },
  {
    name: 'Minuta Coordinación Semanal.pdf',
    type: 'PDF',
    size: '456 KB',
    modified: '2026-05-27',
    folder: 'Reportes',
  },
];

export default function Documents() {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <div className="bg-card border-b border-border p-4 md:p-6 sticky top-0 z-10">
        <h1 className="text-foreground mb-4">Documentos</h1>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Buscar documentos..."
            className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="p-4 md:p-6 space-y-6">
        {/* Folders */}
        <div>
          <h2 className="text-foreground mb-3">Carpetas</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {folders.map((folder) => {
              const Icon = folder.icon;
              return (
                <div
                  key={folder.name}
                  className="bg-card border border-border rounded-lg p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Folder className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{folder.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {folder.count} {folder.count === 1 ? 'archivo' : 'archivos'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Documents */}
        <div className="bg-card border border-border rounded-lg">
          <div className="p-4 border-b border-border">
            <h2 className="text-foreground">Documentos Recientes</h2>
          </div>
          <div className="divide-y divide-border">
            {recentDocs.map((doc, i) => (
              <div
                key={i}
                className="p-4 hover:bg-secondary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-lg mt-0.5">
                    <FileText className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{doc.name}</p>
                    <div className="flex flex-wrap gap-3 mt-1 text-sm text-muted-foreground">
                      <span>{doc.size}</span>
                      <span>•</span>
                      <span>{doc.folder}</span>
                      <span>•</span>
                      <span>
                        {new Date(doc.modified).toLocaleDateString('es-MX', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg border border-border hover:bg-secondary transition-colors flex-shrink-0">
                    <Download className="w-4 h-4 text-foreground" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upload Area */}
        <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
          <div className="flex flex-col items-center gap-3">
            <div className="p-3 bg-primary/10 rounded-full">
              <FileText className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Subir documentos</p>
              <p className="text-sm text-muted-foreground mt-1">
                Arrastra archivos aquí o haz clic para seleccionar
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
