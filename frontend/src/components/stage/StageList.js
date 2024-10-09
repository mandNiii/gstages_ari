import React, { useState, useEffect } from 'react';
import StageService from "./service/StageService";
import '../List.css'
import StageForm from "./StageForm";

const StageList = () => {

    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStageId, setSelectedStageId] = useState(null);

    useEffect( () => {
        StageService.getAllStages()
            .then(data => {
                setStages(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Unable to get the stages list");
                setLoading(false);
            });
    }, [] );

    const handleShowId = (id) => {
        setSelectedStageId(selectedStageId === id ? null : id);
    };

    const handleDelete = (id) => {
        StageService.deleteStage(id)
            .then(() => {
                setStages(stages.filter(student => student.id !== id));
            })
            .catch(() => {
                setError(`Error while trying to delete the stage ${id}`);
            });
    };

    const handleStageAdded = (newStage) => {
        setStages([...stages, newStage]);
    };

    if (loading) return <p>Chargement en cours...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="list-container">
            {stages.map(stage => (
                <div key={stage.id} className="list-item">
                    <div className="item-header">
                        <h2>{stage.name}</h2>
                        <div className="button-group">
                            <button
                                className="button button-show"
                                onClick={() => handleShowId(stage.id)}>
                                {selectedStageId === stage.id ? "Masquer" : "Afficher"}
                            </button>
                            <button
                                className="button button-delete"
                                onClick={() => handleDelete(stage.id)}>
                                Supprimer
                            </button>
                        </div>
                    </div>
                    {selectedStageId === stage.id && (
                        <div className="item-details">
                            <p>ID : {stage.id}</p>
                            <p>Description : {stage.description}</p>
                        </div>
                    )}
                </div>
            ))}
            <StageForm onStageAdded={handleStageAdded} />
        </div>
    );
};

export default StageList;