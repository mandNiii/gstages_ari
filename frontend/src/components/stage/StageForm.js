import React, { useEffect, useState } from 'react';
import StageService from './service/StageService';
import EnterpriseService from '../enterprise/service/EnterpriseService';
import '../Form.css';

const StageForm = ({ onStageAdded, stageToEdit, onStageUpdated }) => {
    const userRole = localStorage.getItem('role');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [enterpriseId, setEnterpriseId] = useState('');
    const [enterprises, setEnterprises] = useState([]);
    const [stages, setStages] = useState([]);
    const [error, setError] = useState(null);
    const [isFormDisabled, setIsFormDisabled] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [isEmptyStage, setIsEmptyStages] = useState(false);

    useEffect(() => {
        EnterpriseService.getAllEnterprises()
            .then(data => {
                setEnterprises(data);
                setIsFormDisabled(data.length === 0);
            })
            .catch(() => {
                setError("Erreur lors de la récupération des entreprises");
            });

        StageService.getAllStages()
            .then(data => {
                setIsEmptyStages(data.length === 0);
            })
            .catch(() => {
                setError("Erreur lors de la récupération des stages");
            });

        if (stageToEdit) {
            setName(stageToEdit.name);
            setDescription(stageToEdit.description);
            setEnterpriseId(stageToEdit.enterpriseId);
            setIsEditing(true);
        } else {
            resetForm();
        }
    }, [stageToEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!enterpriseId) {
            setError("Veuillez sélectionner une entreprise.");
            return;
        }

        const stageData = { name, description, enterpriseId };

        if (isEditing) {
            StageService.updateStage(stageToEdit.id, stageData)
                .then(updatedStage => {
                    onStageUpdated(updatedStage);
                    resetForm();
                })
                .catch(err => {
                    setError(err.message);
                });
        } else {
            StageService.addStage(stageData)
                .then(addedStage => {
                    onStageAdded(addedStage);
                    resetForm();
                })
                .catch(err => {
                    setError(err.message);
                });
        }
    };

    const resetForm = () => {
        setName('');
        setDescription('');
        setEnterpriseId('');
        setIsEditing(false);
        setError(null);
    };


    if (userRole === 'ROLE_STUDENT') {
        if (isEmptyStage) {
            return (
                <div className="form-container">
                    <p className="disabled-message">Aucun stage n'est disponible pour le moment.</p>
                </div>
            );
        } else {
            return (
                <div className="form-container">
                    <p className="disabled-message">
                        La création et la modification de stages ne sont pas disponibles pour les comptes étudiants.
                    </p>
                </div>
            );
        }
    }

    return (
        <div className="form-container">
            {error && <p className="error-message">{error}</p>}
            {isFormDisabled && (
                <p className="disabled-message">
                    Veuillez d'abord ajouter une entreprise avant de pouvoir ajouter un stage.
                </p>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nom du stage :</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isFormDisabled}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Description :</label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={isFormDisabled}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Entreprise :</label>
                    <select
                        value={enterpriseId}
                        onChange={(e) => setEnterpriseId(e.target.value)}
                        disabled={isFormDisabled}
                        required
                    >
                        <option value="" disabled>Choisissez une entreprise</option>
                        {enterprises.map(enterprise => (
                            <option key={enterprise.id} value={enterprise.id}>
                                {enterprise.name}
                            </option>
                        ))}
                    </select>
                </div>
                <button type="submit" className="button-submit" disabled={isFormDisabled}>
                    {isEditing ? "Modifier" : "Ajouter"}
                </button>
            </form>
        </div>
    );
};

export default StageForm;