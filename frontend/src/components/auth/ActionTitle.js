import React from 'react';

const ActionTitle = ({ userRole, isEditing, entity, isFormDisabled }) => {
    if (userRole === 'ROLE_STUDENT') {
        return (
            <p className="disabled-message">
                La création et la suppression d'un(e) {entity} ne sont disponibles que pour les comptes directeur.
            </p>
        );
    }
    if (isFormDisabled) {
        return (
            <p className="disabled-message">
                Il faut d'abord rajouter une entreprise avant de pouvoir rajouter un stage.
            </p>
        );
    }
    return (
        <h2>
            {isEditing ? `Modifier un(e) ${entity}` : `Ajouter un(e) ${entity}`}
        </h2>
    );
};

export default ActionTitle;
