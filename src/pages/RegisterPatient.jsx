import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import "./RegisterPatient.css"; 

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

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const agregarContacto = () => setForm({
    ...form, 
    emergencyContacts: [...form.emergencyContacts, { name: "", phone: "", relationship: "" }]
  });

  const agregarCondicion = () => {
    if (!condicionTexto.trim()) return;
    setForm({ ...form, chronicConditions: [...form.chronicConditions, condicionTexto.trim()] });
    setCondicionTexto("");
  };

  const guardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    try {
      await addDoc(collection(db, "users"), {
        personalInfo: { fullName: form.fullName, idNumber: form.idNumber, bloodType: form.bloodType },
        medicalInfo: { chronicConditions: form.chronicConditions },
        emergencyContacts: form.emergencyContacts.filter(c => c.name && c.phone),
        scanHistory: [],
        createdAt: serverTimestamp(),
      });
      navigate("/");
    } catch (err) { console.error(err); } 
    finally { setGuardando(false); }
  };

  return (
    <div className="reg-container">
      <button className="btn-volver" onClick={() => navigate("/")}>← Volver</button>
      <h2 className="reg-titulo">Registrar Nuevo Paciente</h2>

      <form onSubmit={guardar}>
        <section className="reg-seccion">
          <h3 className="seccion-titulo">👤 Datos Personales</h3>
          <input className="reg-input" name="fullName" placeholder="Nombre Completo" onChange={handleChange} required />
          <input className="reg-input" name="idNumber" placeholder="CI" onChange={handleChange} required />
          <select className="reg-input" name="bloodType" onChange={handleChange} required>
            <option value="">Tipo de Sangre</option>
            {TIPOS_SANGRE.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </section>

        <section className="reg-seccion">
          <h3 className="seccion-titulo">🏥 Condiciones</h3>
          <div className="reg-fila-input">
            <input className="reg-input" value={condicionTexto} onChange={(e) => setCondicionTexto(e.target.value)} placeholder="Ej: Asma" />
            <button type="button" className="btn-agregar-lista" onClick={agregarCondicion}>+</button>
          </div>
          <div className="reg-tags-container">
            {form.chronicConditions.map((c, i) => (
              <span key={i} className="reg-tag">{c}</span>
            ))}
          </div>
        </section>

        <section className="reg-seccion">
          <h3 className="seccion-titulo">📞 Contactos</h3>
          {form.emergencyContacts.map((c, i) => (
            <div key={i} className="contacto-card-form">
              <input className="reg-input" placeholder="Nombre" onChange={(e) => {
                const n = [...form.emergencyContacts]; n[i].name = e.target.value; setForm({...form, emergencyContacts: n});
              }} />
              <input className="reg-input" placeholder="Teléfono" onChange={(e) => {
                const n = [...form.emergencyContacts]; n[i].phone = e.target.value; setForm({...form, emergencyContacts: n});
              }} />
            </div>
          ))}
          <button type="button" className="btn-añadir-fila" onClick={agregarContacto}>+ Añadir</button>
        </section>

        <button type="submit" className="btn-guardar-main" disabled={guardando}>
          {guardando ? "Guardando..." : "💾 Guardar Paciente"}
        </button>
      </form>
    </div>
  );
}