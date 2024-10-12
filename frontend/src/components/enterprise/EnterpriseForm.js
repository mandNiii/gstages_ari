import React, { useState } from 'react';
import EnterpriseService from "./service/EnterpriseService";
import '../Form.css';

const EnterpriseForm = ({ onEnterpriseAdded }) => {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();

        const newEnterprise = { name, address };


        EnterpriseService.addEnterprise(newEnterprise)
            .then(addedEnterprise => {
                onEnterpriseAdded(addedEnterprise);
                setName('');
                setAddress('');
                setError(null);
            })
            .catch(err => {
                setError(err.message);
            });
    };

    return (
        <div className="form-container">
            <h2>Ajouter une entreprise</h2>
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
                <button type="submit" className="button-submit">Ajouter</button>
            </form>
        </div>
    );
};

export default EnterpriseForm;