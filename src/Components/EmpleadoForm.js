import React, { useState, useEffect } from 'react';
import { createEmpleado, updateEmpleado } from '../services/api.js';
const EmpleadoForm = ({ empleado, onSubmitSuccess, onCancel }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        correo: '',
        rol: '',
        prioridad: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);
    useEffect(() => {
        if (empleado) {
            setFormData({
                nombre: empleado.nombre || '',
                correo: empleado.correo || '',
                rol: empleado.rol || '',
                prioridad: empleado.prioridad || ''
            });
        }
    }, [empleado]);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.nombre.trim()) {
            setError('El nombre del empleado es obligatorio');
            return;
        }
        setSubmitting(true);
        setError(null);

        try {
            if (empleado) {
                await updateEmpleado(empleado.id, formData);
            } else {
                await createEmpleado(formData);
            }
            setFormData({ nombre: '', correo: '', rol: '', prioridad: '' });
            if (onSubmitSuccess) onSubmitSuccess();
        } catch (err) {
            setError('Error al guardar el empleado');
        } finally {
            setSubmitting(false);
        }
    };
    return (
        <form onSubmit={handleSubmit} className="empleado-form">
            {error && <div className="error">{error}</div>}
            <div className="form-group">
                <label htmlFor="nombre">Nombre*:</label>
                <input type="text" id="nombre" name="nombre" value={formData.nombre}
                    onChange={handleChange} disabled={submitting} required />
            </div>
            <div className="form-group">
                <label htmlFor="correo">Correo*:</label>
                <input type="email" id="correo" name="correo" value={formData.correo}
                    onChange={handleChange} disabled={submitting} required />
            </div>
            <div className="form-group">
                <label htmlFor="rol">Rol*:</label>
                <input type="text" id="rol" name="rol" value={formData.rol}
                    onChange={handleChange} disabled={submitting} required />
            </div>
            <div className="form-group">
                <label htmlFor="prioridad">Prioridad*:</label>
                <input type="text" id="prioridad" name="prioridad" value={formData.prioridad}
                    onChange={handleChange} disabled={submitting} required />
            </div>
            <div className="form-actions">
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Guardando...' : empleado ? 'Actualizar' : 'Crear'}
                </button>
                {onCancel && (
                    <button type="button" onClick={onCancel} disabled={submitting}>
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
};
export default EmpleadoForm;