import React, { useState } from 'react';
import StageService from "./service/StageService";
import '../List.css';

const StageForm = ({onStageAdded}) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = (e) => {

        e.preventDefault();
        const newStage = {name, description};

        StageService.checkStageExists(name, description)
            .then(exists => {
                if (exists) {
                    setError("An internship with the same name and description already exists");
                } else {
                    StageService.addStage(newStage)
                        .then(addedStage => {
                            onStageAdded(addedStage);
                            setName('');
                            setDescription('');
                            setError(null);
                        })
                        .catch(() => {
                            setError(`Error while trying to add student : ${newStage}`);
                        });
                }
            })
            .catch(() => {
                setError("Error while trying to check if the internship exists");
            });
    };

    return (
        <form className="stage-form" onSubmit={handleSubmit}>
            <h2>Ajouter un stage</h2>
            {error && <p className="error-message">{error}</p>}
            <div className="form-group">
                <label>Nom du stage :</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
            </div>
            <div className="form-group">
                <label>Description :</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
            </div>
            <button type="submit" className="button button-submit">Ajouter</button>
        </form>
    );
};

export default StageForm;