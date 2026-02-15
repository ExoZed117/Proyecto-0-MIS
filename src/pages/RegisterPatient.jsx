// src/pages/RegisterPatient.jsx
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";/////////////////////////
import { db } from "../firebase/config";
import { useNavigate } from "react-router-dom";

const TIPOS_SANGRE = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function RegisterPatient() {
  const navigate = useNavigate();
  const [guardando, setGuardando] = useState(false);
  const [condicionTexto, setCondicionTexto] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    idNumber: "",
    bloodType: "",
    chronicConditions: [],
    emergencyContacts: [{ name: "", phone: "", relationship: "" }],
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleContactChange = (index, campo, valor) => {
    const nuevos = [...form.emergencyContacts];
    nuevos[index][campo] = valor;
    setForm({ ...form, emergencyContacts: nuevos });
  };

  const agregarContacto = () => {
    setForm({
      ...form,
      emergencyContacts: [
        ...form.emergencyContacts,
        { name: "", phone: "", relationship: "" },
      ],
    });
  };

  const eliminarContacto = (index) => {
    const nuevos = form.emergencyContacts.filter((_, i) => i !== index);
    setForm({ ...form, emergencyContacts: nuevos });
  };

  const agregarCondicion = () => {
    if (!condicionTexto.trim()) return;
    setForm({
      ...form,
      chronicConditions: [...form.chronicConditions, condicionTexto.trim()],
    });
    setCondicionTexto("");
  };

  const eliminarCondicion = (index) => {
    setForm({
      ...form,
      chronicConditions: form.chronicConditions.filter((_, i) => i !== index),
    });
  };

  const guardar = async (e) => {
    e.preventDefault();
    if (!form.fullName || !form.idNumber || !form.bloodType) {
      alert("Completa los campos obligatorios: Nombre, CI y Tipo de Sangre");
      return;
    }
    setGuardando(true);
    try {
      await addDoc(collection(db, "users"), {
        personalInfo: {
          fullName: form.fullName,
          idNumber: form.idNumber,
          bloodType: form.bloodType,
        },
        medicalInfo: {
          chronicConditions: form.chronicConditions,
        },
        emergencyContacts: form.emergencyContacts.filter(
          (c) => c.name && c.phone
        ),
        scanHistory: [],
        createdAt: serverTimestamp(),////////////
      });
      alert("✅ Paciente registrado correctamente");
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("❌ Error al guardar. Revisa la consola.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>➕ Registrar Nuevo Paciente</h2>

      <form onSubmit={guardar} style={styles.form}>

        {/* DATOS PERSONALES */}
        <section style={styles.seccion}>
          <h3 style={styles.subtitulo}>👤 Datos Personales</h3>

          <label style={styles.label}>Nombre Completo *</label>
          <input
            style={styles.input}
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Ej: Juan Carlos Pérez López"
            required
          />

          <label style={styles.label}>Cédula de Identidad *</label>
          <input
            style={styles.input}
            name="idNumber"
            value={form.idNumber}
            onChange={handleChange}
            placeholder="Ej: 9876543"
            required
          />

          <label style={styles.label}>Tipo de Sangre *</label>
          <select
            style={styles.input}
            name="bloodType"
            value={form.bloodType}
            onChange={handleChange}
            required
          >
            <option value="">-- Selecciona --</option>
            {TIPOS_SANGRE.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </section>

        {/* CONDICIONES MÉDICAS */}
        <section style={styles.seccion}>
          <h3 style={styles.subtitulo}>🏥 Condiciones Médicas Crónicas</h3>

          <div style={styles.fila}>
            <input
              style={{ ...styles.input, flex: 1, marginBottom: 0 }}
              value={condicionTexto}
              onChange={(e) => setCondicionTexto(e.target.value)}
              placeholder="Ej: Diabetes tipo 2"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  agregarCondicion();
                }
              }}
            />
            <button
              type="button"
              onClick={agregarCondicion}
              style={styles.botonAgregar}
            >
              + Agregar
            </button>
          </div>

          <div style={styles.tags}>
            {form.chronicConditions.map((c, i) => (
              <span key={i} style={styles.tag}>
                {c}
                <button
                  type="button"
                  onClick={() => eliminarCondicion(i)}
                  style={styles.tagX}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </section>

        {/* CONTACTOS DE EMERGENCIA */}
        <section style={styles.seccion}>
          <h3 style={styles.subtitulo}>📞 Contactos de Emergencia</h3>

          {form.emergencyContacts.map((contacto, i) => (
            <div key={i} style={styles.contactoCard}>
              <input
                style={styles.input}
                placeholder="Nombre del contacto"
                value={contacto.name}
                onChange={(e) => handleContactChange(i, "name", e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="Teléfono (Ej: +591 70123456)"
                value={contacto.phone}
                onChange={(e) => handleContactChange(i, "phone", e.target.value)}
              />
              <input
                style={styles.input}
                placeholder="Relación (Ej: Esposa, Padre)"
                value={contacto.relationship}
                onChange={(e) =>
                  handleContactChange(i, "relationship", e.target.value)
                }
              />
              {form.emergencyContacts.length > 1 && (
                <button
                  type="button"
                  onClick={() => eliminarContacto(i)}
                  style={styles.botonEliminar}
                >
                  🗑️ Eliminar contacto
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={agregarContacto}
            style={styles.botonSecundario}
          >
            + Añadir otro contacto
          </button>
        </section>

        {/* GUARDAR */}
        <button
          type="submit"
          style={styles.botonGuardar}
          disabled={guardando}
        >
          {guardando ? "Guardando..." : "💾 Guardar Paciente"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: 680, margin: "0 auto", padding: "24px 16px" },
  titulo: { color: "#d32f2f", marginBottom: 24 },
  form: { display: "flex", flexDirection: "column", gap: 8 },
  seccion: {
    background: "#fff",
    border: "1px solid #e0e0e0",
    borderRadius: 10,
    padding: 20,
    marginBottom: 16,
  },
  subtitulo: { color: "#333", marginTop: 0, marginBottom: 16 },
  label: { fontSize: 14, color: "#555", marginBottom: 4, display: "block" },
  input: {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 6,
    border: "1px solid #ccc",
    fontSize: 15,
    marginBottom: 12,
    boxSizing: "border-box",
  },
  fila: { display: "flex", gap: 8, alignItems: "center", marginBottom: 12 },
  botonAgregar: {
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: 6,
    cursor: "pointer",
    whiteSpace: "nowrap",
    fontWeight: "bold",
  },
  tags: { display: "flex", flexWrap: "wrap", gap: 8 },
  tag: {
    background: "#fff3e0",
    border: "1px solid #ff9800",
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: 14,
    display: "flex",
    alignItems: "center",
    gap: 6,
  },
  tagX: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 16,
    color: "#e65100",
    padding: 0,
    lineHeight: 1,
  },
  contactoCard: {
    background: "#f9f9f9",
    border: "1px solid #e0e0e0",
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
  },
  botonEliminar: {
    background: "none",
    border: "1px solid #d32f2f",
    color: "#d32f2f",
    padding: "6px 14px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
  },
  botonSecundario: {
    background: "none",
    border: "2px dashed #1976d2",
    color: "#1976d2",
    padding: "10px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 15,
    width: "100%",
    fontWeight: "bold",
  },
  botonGuardar: {
    backgroundColor: "#d32f2f",
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: 8,
    fontSize: 17,
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: 8,
  },
};