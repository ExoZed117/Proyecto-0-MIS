import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import "./Dashboard.css";

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [registrosPorDia, setRegistrosPorDia] = useState([]);
  const [tiposSangre, setTiposSangre] = useState([]);
  const [totalHoy, setTotalHoy] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const snapshot = await getDocs(collection(db, "users"));
      const data = snapshot.docs.map((doc) => doc.data());
      setPatients(data);

      const hoy = new Date().toLocaleDateString();
      let contadorHoy = 0;
      const porDia = {};
      const sangreCount = {};

      data.forEach((p) => {
        if (p.createdAt) {
          const fecha = p.createdAt.toDate().toLocaleDateString();
          porDia[fecha] = (porDia[fecha] || 0) + 1;
          if (fecha === hoy) contadorHoy++;
        }
        const sangre = p.personalInfo?.bloodType;
        if (sangre) {
          sangreCount[sangre] = (sangreCount[sangre] || 0) + 1;
        }
      });

      setTotalHoy(contadorHoy);
      setRegistrosPorDia(Object.keys(porDia).map(fecha => ({ fecha, cantidad: porDia[fecha] })));
      setTiposSangre(Object.keys(sangreCount).map(tipo => ({ tipo, cantidad: sangreCount[tipo] })));
    };
    fetchData();
  }, []);

  return (
    <div className="dash-container">
      <div className="dash-nav">
        <button className="btn-volver-minimal" onClick={() => navigate("/")}>
          <span>&larr;</span> PANEL PRINCIPAL
        </button>
      </div>
      
      <header className="dash-header">
        <h2 className="dash-titulo">Análisis Estadístico</h2>
        <p className="dash-fecha-actual">Corte: {new Date().toLocaleDateString()}</p>
      </header>

      <div className="dash-cards">
        <div className="dash-card">
          <span className="card-label">POBLACIÓN TOTAL</span>
          <p className="card-value">{patients.length}</p>
        </div>
        <div className="dash-card">
          <span className="card-label">INGRESOS (24H)</span>
          <p className="card-value">{totalHoy}</p>
        </div>
      </div>

      <div className="dash-charts-grid">
        <div className="dash-chart-box">
          <div className="chart-header">
            <h4>FRECUENCIA DE REGISTRO</h4>
            <span className="chart-subtitle">Histórico de altas diarias</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={registrosPorDia}>
              <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="fecha" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                itemStyle={{ color: '#22d3ee', fontSize: '12px' }}
              />
              <Line type="stepAfter" dataKey="cantidad" stroke="#22d3ee" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dash-chart-box">
          <div className="chart-header">
            <h4>DISTRIBUCIÓN HEMATOLÓGICA</h4>
            <span className="chart-subtitle">Clasificación por grupo sanguíneo</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={tiposSangre}>
              <CartesianGrid strokeDasharray="2 2" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="tipo" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.02)'}}
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
              />
              <Bar dataKey="cantidad" radius={[4, 4, 0, 0]} barSize={30}>
                {tiposSangre.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#22d3ee' : '#334155'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}