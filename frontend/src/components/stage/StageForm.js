import React, {useEffect, useState} from 'react';
import StageService from "./service/StageService";
import EnterpriseService from "../enterprise/service/EnterpriseService";
import '../Form.css';

const StageForm = ({onStageAdded}) => {
    const userRole = localStorage.getItem('role');
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [enterpriseId, setEnterpriseId] = useState('');
    const [enterprises, setEnterprises] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        EnterpriseService.getAllEnterprises()
            .then(data => {
                setEnterprises(data);
            })
            .catch(() => {
                setError("Erreur lors de la récupération des entreprises");
            });
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!enterpriseId) {
            setError("Veuillez sélectionner une entreprise.");
            return;
        }

        const newStage = {
            name,
            description,
            enterpriseId
        };

        StageService.addStage(newStage)
            .then(addedStage => {
                onStageAdded(addedStage);
                setName('');
                setDescription('');
                setEnterpriseId('');
                setError(null);
            })
            .catch(err => {
                setError(err.message);
            });
    };

    return (
        <div className="form-container">
            {userRole === 'ROLE_STUDENT' ? (
                <p className="disabled-message">
                    La création et la suppression d'un stage ne sont disponibles que pour les comptes directeur et tuteur.
                </p>
            ) : (
                <h2>Ajouter un stage</h2>
            )}
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nom du stage :</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={userRole === 'ROLE_STUDENT'}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Description :</label>
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={userRole === 'ROLE_STUDENT'}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Entreprise :</label>
                    <select
                        value={enterpriseId}
                        onChange={(e) => setEnterpriseId(e.target.value)}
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
                <button type="submit" className="button-submit"
                        disabled={userRole === 'ROLE_STUDENT'}
                        >
                    Ajouter
                </button>
            </form>
        </div>
    );
};

export default StageForm;