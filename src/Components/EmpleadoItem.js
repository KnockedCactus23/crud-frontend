import React from 'react';
const EmpleadoItem = ({ empleado, onDelete, onEdit }) => {
    return (
        <div className="empleado-item">
            <div className="empleado-info">
                <h3>{empleado.nombre}</h3>
                <p><strong>Correo:</strong> {empleado.correo || 'No especificado'}</p>
                <p><strong>Rol:</strong> {empleado.rol || 'No especificado'}</p>
                <p><strong>Prioridad:</strong> {empleado.prioridad || 'No especificada'}</p>
            </div>
            <div className="empleado-actions">
                <button onClick={onEdit} className="edit-btn">Editar</button>
                <button onClick={onDelete} className="delete-btn">Eliminar</button>
            </div>
        </div>
    );
}
export default EmpleadoItem;
