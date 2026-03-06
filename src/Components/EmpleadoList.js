import React, { useState, useEffect } from 'react';
import { getEmpleados, deleteEmpleado } from '../services/api';
import EmpleadoItem from './EmpleadoItem';
import EmpleadoForm from './EmpleadoForm';
const EmpleadoList = () => {
    const [empleados, setEmpleados] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const fetchEmpleados = async () => {
        setLoading(true);
        try {
            const data = await getEmpleados();
            setEmpleados(data);
            setError(null);
        } catch (err) {
            setError('Error al cargar los empleados');
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchEmpleados();
    }, []);
    const handleDelete = async (id) => {
        if (window.confirm('¿Estás seguro de que quieres eliminar este empleado?')) {
            try {
                await deleteEmpleado(id);
                setEmpleados(empleados.filter(empleado => empleado.id !== id));
            } catch (err) {
                setError('Error al eliminar el empleado');
            }
        }
    };
    const handleEdit = (id) => {
        setEditingId(id);
    };
    const handleCancelEdit = () => {
        setEditingId(null);
    };
    const handleFormSubmit = () => {
        fetchEmpleados();
        setEditingId(null);
    };

    if (loading) return <div>Cargando empleados...</div>;
    if (error) return <div className="error">{error}</div>;
    return (
        <div className="country-list">
            <h2>Lista de Empleados</h2>
            {!editingId && (
                <div className="new-country">
                    <h3>Agregar Nuevo Empleado</h3>
                    <EmpleadoForm onSubmitSuccess={handleFormSubmit} />
                </div>
            )}
            <div className="countries">
                {empleados.length === 0 ? (
                    <p>No hay empleados registrados.</p>
                ) : (
                    empleados.map(empleado => (
                        <div key={empleado.id}>
                            {editingId === empleado.id ? (
                                <div className="edit-form">
                                    <h3>Editar Empleado</h3>
                                    <EmpleadoForm
                                        empleado={empleado}
                                        onSubmitSuccess={handleFormSubmit}
                                        onCancel={handleCancelEdit}
                                    />
                                </div>
                            ) : (
                                <EmpleadoItem
                                    empleado={empleado}
                                    onDelete={() => handleDelete(empleado.id)}
                                    onEdit={() => handleEdit(empleado.id)}
                                />
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
export default EmpleadoList;