// src/components/QRCard.jsx
import { QRCodeSVG } from "qrcode.react";

export default function QRCard({ paciente }) {

  const imprimir = () => {
    window.print();
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.card} id="qr-card">
        <div style={styles.header}>
          <span style={styles.emoji}>🏥</span>
          <span style={styles.titulo}>MediQR</span>
        </div>

        <QRCodeSVG
          value={paciente.id}
          size={200}
          level="H"
          includeMargin={true}
        />

        <div style={styles.info}>
          <p style={styles.nombre}>{paciente.personalInfo.fullName}</p>
          <p style={styles.sangre}>
            Tipo de Sangre:{" "}
            <strong style={{ color: "#d32f2f" }}>
              {paciente.personalInfo.bloodType}
            </strong>
          </p>
          <p style={styles.ci}>CI: {paciente.personalInfo.idNumber}</p>
        </div>

        <p style={styles.instruccion}>
          Escanea este QR en caso de emergencia
        </p>
      </div>

      <button onClick={imprimir} style={styles.boton}>
        🖨️ Imprimir QR
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 16,
  },
  card: {
    backgroundColor: "#fff",
    border: "2px solid #d32f2f",
    borderRadius: 12,
    padding: 24,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    width: 280,
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  },
  header: { display: "flex", alignItems: "center", gap: 8 },
  emoji: { fontSize: 28 },
  titulo: { fontSize: 22, fontWeight: "bold", color: "#d32f2f" },
  info: { textAlign: "center" },
  nombre: { fontSize: 16, fontWeight: "bold", margin: "4px 0" },
  sangre: { fontSize: 15, margin: "4px 0" },
  ci: { fontSize: 14, color: "#666", margin: "4px 0" },
  instruccion: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    borderTop: "1px solid #eee",
    paddingTop: 8,
    marginTop: 4,
  },
  boton: {
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: "10px 24px",
    borderRadius: 8,
    fontSize: 15,
    cursor: "pointer",
    fontWeight: "bold",
  },
};