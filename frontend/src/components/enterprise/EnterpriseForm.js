import React, { useState, useEffect } from 'react';
import EnterpriseService from "./service/EnterpriseService";
import '../Form.css';

const EnterpriseForm = ({ onEnterpriseAdded, enterpriseToEdit, onEnterpriseUpdated }) => {
    const userRole = localStorage.getItem('role');
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isEnterpriseEmpty, setIsEnterpriseEmpty] = useState(false);

    useEffect(() => {
        EnterpriseService.getAllEnterprises()
            .then(data => {
                setIsEnterpriseEmpty(data.length === 0);
            })
            .catch(() => {
                setError("Erreur lors de la récupération des entreprises");
            });
        if (enterpriseToEdit) {
            setName(enterpriseToEdit.name);
            setAddress(enterpriseToEdit.address);
            setIsEditing(true);
        } else {
            resetForm();
        }
    }, [enterpriseToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const enterpriseData = { name, address };

        if (isEditing) {
            EnterpriseService.updateEnterprise(enterpriseToEdit.id, enterpriseData)
                .then(updatedEnterprise => {
                    onEnterpriseUpdated(updatedEnterprise);
                    resetForm();
                })
                .catch(err => {
                    setError(err.message);
                });
        } else {
            EnterpriseService.addEnterprise(enterpriseData)
                .then(addedEnterprise => {
                    onEnterpriseAdded(addedEnterprise);
                    resetForm();
                })
                .catch(err => {
                    setError(err.message);
                });
        }
    };

    const resetForm = () => {
        setName('');
        setAddress('');
        setError(null);
        setIsEditing(false);
    };

    if (userRole === 'ROLE_STUDENT') {
        if (isEnterpriseEmpty) {
            return (
                <div className="form-container">
                    <p className="disabled-message">Aucune entreprise n'est disponible pour le moment.</p>
                </div>
            );
        } else {
            return (
                <div className="form-container">
                    <p className="disabled-message">
                        La création et la modification d'entreprises ne sont pas disponibles pour les comptes étudiants.
                    </p>
                </div>
            );
        }
    }

    return (
        <div className="form-container">
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nom de l'entreprise :</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Adresse :</label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="button-submit">
                    {isEditing ? "Modifier" : "Ajouter"}
                </button>
            </form>
        </div>
    );
};

export default EnterpriseForm;