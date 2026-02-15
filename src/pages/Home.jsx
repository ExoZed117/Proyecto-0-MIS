// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import QRCard from "../components/QRCard";

export default function Home() {
  const [pacientes, setPacientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [seleccionado, setSeleccionado] = useState(null);
  const navigate = useNavigate();

  const cargarPacientes = async () => {
    setCargando(true);
    try {
      const snapshot = await getDocs(collection(db, "users"));
      const lista = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setPacientes(lista);
    } catch (e) {
      console.error(e);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPacientes();
  }, []);

  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este paciente?")) return;
    await deleteDoc(doc(db, "users", id));
    cargarPacientes();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.titulo}>🏥 MediQR — Panel de Gestión</h1>
          <p style={styles.subtitulo}>
            {pacientes.length} paciente(s) registrado(s)
          </p>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            style={styles.botonDashboard}
            onClick={() => navigate("/dashboard")}
          >
            📊 Dashboard
          </button>

          <button
            style={styles.botonNuevo}
            onClick={() => navigate("/registrar")}
          >
            ➕ Nuevo Paciente
          </button>
        </div>
      </div>

      {cargando ? (
        <p style={styles.cargando}>Cargando pacientes...</p>
      ) : pacientes.length === 0 ? (
        <div style={styles.vacio}>
          <p style={{ fontSize: 48 }}>👤</p>
          <p>No hay pacientes registrados todavía.</p>
          <button
            style={styles.botonNuevo}
            onClick={() => navigate("/registrar")}
          >
            Registrar el primero
          </button>
        </div>
      ) : (
        <div style={styles.grid}>
          {pacientes.map((p) => (
            <div key={p.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.sangre}>{p.personalInfo?.bloodType}</span>
                <span style={styles.nombre}>{p.personalInfo?.fullName}</span>
              </div>

              <p style={styles.ci}>CI: {p.personalInfo?.idNumber}</p>

              {p.medicalInfo?.chronicConditions?.length > 0 && (
                <div style={styles.condiciones}>
                  {p.medicalInfo.chronicConditions.map((c, i) => (
                    <span key={i} style={styles.tag}>
                      {c}
                    </span>
                  ))}
                </div>
              )}

              {p.emergencyContacts?.length > 0 && (
                <p style={styles.contacto}>
                  📞 {p.emergencyContacts[0].name} —{" "}
                  {p.emergencyContacts[0].phone}
                </p>
              )}

              <div style={styles.acciones}>
                <button
                  style={styles.botonQR}
                  onClick={() =>
                    setSeleccionado(seleccionado?.id === p.id ? null : p)
                  }
                >
                  {seleccionado?.id === p.id ? "🔼 Ocultar QR" : "🔲 Ver QR"}
                </button>
                <button
                  style={styles.botonEliminar}
                  onClick={() => eliminar(p.id)}
                >
                  🗑️ Eliminar
                </button>
              </div>

              {seleccionado?.id === p.id && (
                <div style={styles.qrContainer}>
                  <QRCard paciente={p} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth: 1100, margin: "0 auto", padding: "24px 16px" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 28,
    flexWrap: "wrap",
    gap: 12,
  },
  titulo: { color: "#d32f2f", margin: 0 },
  subtitulo: { color: "#888", margin: "4px 0 0", fontSize: 15 },
  botonNuevo: {
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: 8,
    fontSize: 15,
    fontWeight: "bold",
    cursor: "pointer",
  },
  cargando: { textAlign: "center", color: "#888", fontSize: 18, marginTop: 60 },
  vacio: { textAlign: "center", color: "#888", marginTop: 60 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
    gap: 20,
  },
  card: {
    background: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 8,
  },
  sangre: {
    background: "#d32f2f",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: 20,
    fontWeight: "bold",
    fontSize: 15,
    flexShrink: 0,
  },
  nombre: { fontSize: 17, fontWeight: "bold", color: "#222" },
  ci: { color: "#666", fontSize: 14, margin: "0 0 10px" },
  condiciones: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 },
  tag: {
    background: "#fff3e0",
    border: "1px solid #ffb74d",
    borderRadius: 20,
    padding: "3px 10px",
    fontSize: 13,
    color: "#e65100",
  },
  contacto: { fontSize: 14, color: "#555", margin: "0 0 12px" },
  acciones: { display: "flex", gap: 10 },
  botonQR: {
    flex: 1,
    background: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "9px",
    borderRadius: 7,
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 14,
  },
  botonEliminar: {
    background: "none",
    border: "1px solid #d32f2f",
    color: "#d32f2f",
    padding: "9px 14px",
    borderRadius: 7,
    cursor: "pointer",
    fontSize: 14,
  },
  qrContainer: {
    marginTop: 16,
    borderTop: "1px solid #eee",
    paddingTop: 16,
    display: "flex",
    justifyContent: "center",
  },
  botonDashboard: {
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "12px 20px",
    borderRadius: 8,
    fontSize: 15,
    fontWeight: "bold",
    cursor: "pointer",
  },
};
