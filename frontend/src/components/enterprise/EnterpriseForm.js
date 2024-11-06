import React, {useState, useEffect} from 'react';
import EnterpriseService from "./service/EnterpriseService";
import ActionTitle from "../auth/ActionTitle";
import '../Form.css';

const EnterpriseForm = ({ onEnterpriseAdded, enterpriseToEdit, onEnterpriseUpdated }) => {
    const userRole = localStorage.getItem('role');
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (enterpriseToEdit) {
            setName(enterpriseToEdit.name);
            setAddress(enterpriseToEdit.address);
            setIsEditing(true);
        } else {
            setName('');
            setAddress('');
            setIsEditing(false);
        }
    }, [enterpriseToEdit]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const enterpriseData = { name, address };

        if (isEditing) {
            EnterpriseService.updateEnterprise(enterpriseToEdit.id, enterpriseData)
                .then(updatedEnterprise => {
                    onEnterpriseUpdated(updatedEnterprise);
                    setName('');
                    setAddress('');
                    setError(null);
                })
                .catch(err => {
                    setError(err.message);
                });
        } else {
            EnterpriseService.addEnterprise(enterpriseData)
                .then(addedEnterprise => {
                    onEnterpriseAdded(addedEnterprise);
                    setName('');
                    setAddress('');
                    setError(null);
                })
                .catch(err => {
                    setError(err.message);
                });
        }
    };

    return (
        <div className="form-container">
            <ActionTitle userRole={userRole} isEditing={isEditing} entity={'entreprise'} />
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nom de l'entreprise :</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={userRole === 'ROLE_STUDENT'}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Adresse :</label>
                    <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        disabled={userRole === 'ROLE_STUDENT'}
                        required
                    />
                </div>
                <button type="submit" className="button-submit"
                        disabled={userRole === 'ROLE_STUDENT'}
                >
                    {isEditing ? "Modifier" : "Ajouter"}
                </button>
            </form>
        </div>
    );
};

export default EnterpriseForm;