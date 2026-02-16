import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import QRCard from "../components/QRCard";
import "./Home.css";

export default function Home() {
  const [pacientes, setPacientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [seleccionado, setSeleccionado] = useState(null); // Estado para el Modal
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
    <div className="home-container">
      <div className="home-header">
        <div>
          <h1 className="home-titulo">MediQR — Panel</h1>
          <p className="home-subtitulo">{pacientes.length} registrado(s)</p>
        </div>

        <div className="header-acciones">
          <button 
            className="btn-dashboard" 
            onClick={() => navigate("/dashboard")}
          >
            📊 Dashboard
          </button>

          <button 
            className="btn-nuevo" 
            onClick={() => navigate("/registrar")}
          >
            ➕ Nuevo
          </button>
        </div>
      </div>

      {cargando ? (
        <p className="cargando">Cargando...</p>
      ) : (
        <div className="pacientes-grid">
          {pacientes.map((p) => (
            <div key={p.id} className="paciente-card">
              <div className="card-header">
                <span className="badge-sangre">{p.personalInfo?.bloodType}</span>
                <span className="paciente-nombre">{p.personalInfo?.fullName}</span>
              </div>

              <p className="paciente-ci">CI: {p.personalInfo?.idNumber}</p>

              <div className="condiciones-container">
                {p.medicalInfo?.chronicConditions?.map((c, i) => (
                  <span key={i} className="tag-condicion">
                    {c}
                  </span>
                ))}
              </div>

              <div className="acciones-container">
                <button
                  className="btn-qr"
                  onClick={() => setSeleccionado(p)} // Abrir Modal
                >
                  Ver QR
                </button>
                <button 
                  className="btn-eliminar" 
                  onClick={() => eliminar(p.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {seleccionado && (
        <QRCard 
          paciente={seleccionado} 
          alCerrar={() => setSeleccionado(null)} 
        />
      )}
    </div>
  );
}