import React, { useState, useEffect } from 'react';
import StageService from "./service/StageService";
import EnterpriseService from "../enterprise/service/EnterpriseService";
import '../Form.css';
import StageForm from "./StageForm";

const StageList = () => {

    const userRole = localStorage.getItem('role');
    const [stages, setStages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStageId, setSelectedStageId] = useState(null);
    const [stageToEdit, setStageToEdit] = useState(null);

    useEffect(() => {
        StageService.getAllStages()
            .then(async (data) => {
                const updatedStages = await Promise.all(
                    data.map(async (stage) => {
                        const enterpriseName = await EnterpriseService.getEnterpriseNameById(stage.enterpriseId);
                        return { ...stage, enterpriseName };
                    })
                );
                setStages(updatedStages);
                setLoading(false);
            })
            .catch(() => {
                setError("Unable to get the stages list");
                setLoading(false);
            });
    }, []);

    const handleShowId = (id) => {
        setSelectedStageId(selectedStageId === id ? null : id);
    };

    const handleDelete = (id) => {
        StageService.deleteStage(id)
            .then(() => {
                setStages(stages.filter(stage => stage.id !== id));
            })
            .catch(() => {
                setError(`Error while trying to delete the stage ${id}`);
            });
    };

    const handleStageAdded = (newStage) => {
        EnterpriseService.getEnterpriseNameById(newStage.enterpriseId)
            .then((enterpriseName) => {
                setStages([...stages, { ...newStage, enterpriseName }]);
            });
    };

    const handleStageUpdated = (updatedStage) => {
        EnterpriseService.getEnterpriseNameById(updatedStage.enterpriseId)
            .then((enterpriseName) => {
                const updatedStageWithEnterpriseName = { ...updatedStage, enterpriseName };
                setStages(stages.map(stage =>
                    stage.id === updatedStage.id ? updatedStageWithEnterpriseName : stage
                ));
                setStageToEdit(null);
            })
            .catch((err) => {
                console.error("Erreur lors de la mise à jour de l'entreprise :", err);
            });
    };

    const handleEdit = (stage) => {
        setStageToEdit(stage);
    };

    if (loading) return <p>Chargement en cours...</p>;

    if (error) return <p>{error}</p>;

    return (
        <div className="container">
            <div className="list-container">
                <StageForm onStageAdded={handleStageAdded} stageToEdit={stageToEdit} onStageUpdated={handleStageUpdated} />
                {stages.map(stage => (
                    <div key={stage.id} className="list-item">
                        <div className="item-header">
                            <h2>{stage.name}</h2>
                            <div className="button-group">
                                <button
                                    className="button button-show"
                                    onClick={() => handleShowId(stage.id)}>
                                    {selectedStageId === stage.id ? "Masquer" : "Détails"}
                                </button>
                                <button
                                    className="button button-edit"
                                    onClick={() => handleEdit(stage)}
                                    disabled={userRole === 'ROLE_STUDENT'}>
                                    Modifier
                                </button>
                                <button
                                    className="button button-delete"
                                    onClick={() => handleDelete(stage.id)}
                                    disabled={userRole === 'ROLE_STUDENT'}>
                                    Supprimer
                                </button>
                            </div>
                        </div>
                        {selectedStageId === stage.id && (
                            <div className="item-details">
                                <p>ID : {stage.id}</p>
                                <p>Description : {stage.description}</p>
                                <p>Enterprise : {stage.enterpriseName}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StageList;