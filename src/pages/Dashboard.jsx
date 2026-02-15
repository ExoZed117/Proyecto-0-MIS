import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [registrosPorDia, setRegistrosPorDia] = useState([]);
  const [tiposSangre, setTiposSangre] = useState([]);
  const [totalHoy, setTotalHoy] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const data = snapshot.docs.map((doc) => doc.data());
      setPatients(data);

      // TOTAL HOY
      const hoy = new Date().toLocaleDateString();
      let contadorHoy = 0;

      const porDia = {};
      const sangreCount = {};

      data.forEach((p) => {
        if (p.createdAt) {
          const fecha = p.createdAt.toDate().toLocaleDateString();

          // Conteo por día
          porDia[fecha] = (porDia[fecha] || 0) + 1;

          // Conteo hoy
          if (fecha === hoy) contadorHoy++;
        }

        // Conteo por tipo de sangre
        const sangre = p.personalInfo?.bloodType;
        if (sangre) {
          sangreCount[sangre] = (sangreCount[sangre] || 0) + 1;
        }
      });

      setTotalHoy(contadorHoy);

      setRegistrosPorDia(
        Object.keys(porDia).map((fecha) => ({
          fecha,
          cantidad: porDia[fecha],
        }))
      );

      setTiposSangre(
        Object.keys(sangreCount).map((tipo) => ({
          tipo,
          cantidad: sangreCount[tipo],
        }))
      );
    };

    fetchData();
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📊 Dashboard Médico</h2>

      {/* CARDS */}
      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Pacientes</h3>
          <p>{patients.length}</p>
        </div>
        <div style={styles.card}>
          <h3>Registrados Hoy</h3>
          <p>{totalHoy}</p>
        </div>
      </div>

      {/* GRÁFICA POR DÍA */}
      <div style={styles.chartContainer}>
        <h3>📈 Registros por Día</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={registrosPorDia}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="fecha" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="cantidad" stroke="#1976d2" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* GRÁFICA TIPO DE SANGRE */}
      <div style={styles.chartContainer}>
        <h3>🩸 Distribución por Tipo de Sangre</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={tiposSangre}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="tipo" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="cantidad" fill="#d32f2f" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "24px",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  title: {
    marginBottom: "20px",
    color: "#d32f2f",
  },
  cards: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
  },
  card: {
    flex: 1,
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  chartContainer: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "30px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  },
};
