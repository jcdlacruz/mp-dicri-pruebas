// frontend/dicri-frontend/src/pages/ExpedienteFormPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
// Importa componentes básicos de tu UI
// import { Form, Button, Table, Alert } from '../components/ui'; 

const ExpedienteFormPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    
    // Estado para datos del Expediente
    const [datosGenerales, setDatosGenerales] = useState('');
    const [expedienteId, setExpedienteId] = useState(null);
    const [indicios, setIndicios] = useState([]);
    const [nuevoIndicio, setNuevoIndicio] = useState({ descripcion: '', ubicacion: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- Manejo de Indicios en el Frontend ---
    const handleAddIndicio = () => {
        if (nuevoIndicio.descripcion && nuevoIndicio.ubicacion) {
            setIndicios([...indicios, nuevoIndicio]);
            setNuevoIndicio({ descripcion: '', ubicacion: '' });
        } else {
            alert('La descripción y ubicación del indicio son obligatorias.');
        }
    };

    // --- Creación y Registro en el Backend ---
    const handleSubmitExpediente = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!datosGenerales || indicios.length === 0) {
            setError('Debe ingresar datos generales y al menos un indicio.');
            setLoading(false);
            return;
        }

        try {
            // 1. Crear el Expediente (Estado: REGISTRADO)
            const expResponse = await API.post('/expedientes', { datos_generales: datosGenerales });
            const newExpId = expResponse.data.id;
            setExpedienteId(newExpId);

            // 2. Registrar todos los Indicios
            for (const indicio of indicios) {
                await API.post(`/expedientes/${newExpId}/indicios`, indicio);
            }

            alert('Expediente e indicios registrados con éxito.');
            navigate('/dashboard'); // Redirigir al dashboard
        } catch (err) {
            setError('Error al registrar el expediente: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setLoading(false);
        }
    };

    // --- Envío a Revisión (Botón del Técnico) ---
    const handleSendToReview = async () => {
        if (!expedienteId) {
            alert('Primero debe guardar el expediente.');
            return;
        }
        setLoading(true);
        try {
            await API.put(`/expedientes/${expedienteId}/revision`);
            alert('Expediente enviado a revisión. El coordinador lo verá en su lista.');
            navigate('/dashboard');
        } catch (err) {
            setError('Error al enviar a revisión: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h2>{expedienteId ? `Editando Expediente #${expedienteId}` : 'Registro de Nuevo Expediente DICRI'}</h2>
            
            {error && <div className="alert alert-danger">{error}</div>}
            
            {/* Sección 1: Datos Generales */}
            <form onSubmit={handleSubmitExpediente}>
                <label>Datos Generales del Caso:</label>
                <textarea 
                    value={datosGenerales} 
                    onChange={(e) => setDatosGenerales(e.target.value)} 
                    required 
                />
                <button type="submit" disabled={loading || expedienteId}>
                    {loading ? 'Guardando...' : 'Guardar Expediente Inicial'}
                </button>
            </form>

            {/* Sección 2: Gestión de Indicios */}
            <h3>Indicios Asociados</h3>
            <div>
                {/* Formulario para agregar un solo indicio */}
                <input 
                    placeholder="Descripción" 
                    value={nuevoIndicio.descripcion} 
                    onChange={(e) => setNuevoIndicio({...nuevoIndicio, descripcion: e.target.value})}
                />
                <input 
                    placeholder="Ubicación" 
                    value={nuevoIndicio.ubicacion} 
                    onChange={(e) => setNuevoIndicio({...nuevoIndicio, ubicacion: e.target.value})}
                />
                <button onClick={handleAddIndicio}>Agregar Indicio</button>
            </div>

            {/* Tabla de Indicios Registrados Localmente */}
            <h4>Lista de Indicios ({indicios.length})</h4>
            {/* Aquí iría un componente TableComponent mostrando la lista de 'indicios' */}
            
            {/* Botón de Flujo: Enviar a Revisión */}
            {expedienteId && (
                <button onClick={handleSendToReview} disabled={loading} className="btn-primary mt-4">
                    Enviar a Revisión (Paso 2)
                </button>
            )}
        </div>
    );
};

export default ExpedienteFormPage;