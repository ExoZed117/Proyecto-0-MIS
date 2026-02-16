import { QRCodeSVG } from "qrcode.react";
import "./QRCard.css";

export default function QRCard({ paciente, alCerrar }) {
  if (!paciente) return null;

  const imprimir = () => window.print();

  return (
    <div className="modal-overlay" onClick={alCerrar}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="btn-cerrar" onClick={alCerrar}>&times;</button>
        
        <div className="qr-printable-card" id="qr-card">
          <header className="qr-header-minimal">
            <h2 className="qr-titulo-card">MEDIQR SYSTEM</h2>
            <div className="badge-uso">Identificación Clínica</div>
          </header>

          <QRCodeSVG
            value={paciente.id}
            size={180}
            level="H"
            includeMargin={true}
            // Mantenemos el QR limpio y profesional
          />

          <div className="qr-info-text">
            <p className="qr-nombre">{paciente.personalInfo?.fullName}</p>
            <p style={{ fontSize: "14px" }}>
              GRUPO SANGUÍNEO: <span className="qr-sangre-label">{paciente.personalInfo?.bloodType}</span>
            </p>
            <p style={{ fontSize: "12px", color: "#64748b", fontFamily: "monospace" }}>
              ID: {paciente.personalInfo?.idNumber}
            </p>
          </div>
          
          <footer style={{ borderTop: "1px solid #e2e8f0", marginTop: "15px", paddingTop: "10px", fontSize: "9px", color: "#94a3b8", textTransform: "uppercase", letterSpacing: "1px" }}>
            Acceso restringido a personal médico
          </footer>
        </div>

        <button onClick={imprimir} className="btn-imprimir">
          Generar Reporte Imprimible
        </button>
      </div>
    </div>
  );
}