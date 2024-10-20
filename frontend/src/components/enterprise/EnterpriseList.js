import React, { useState, useEffect } from 'react';
import EnterpriseService from "./service/EnterpriseService";
import StageService from "../stage/service/StageService";
import EnterpriseForm from "./EnterpriseForm";

const EnterpriseList = () => {

    const userRole = localStorage.getItem('role');
    const [enterprises, setEnterprises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedEnterpriseId, setSelectedEnterpriseId] = useState(null);
    const [enterpriseToEdit, setEnterpriseToEdit] = useState(null);

    useEffect(() => {
        EnterpriseService.getAllEnterprises()
            .then(async (data) => {
                const updatedEnterprises = await Promise.all(
                    data.map(async (enterprise) => {
                        if (enterprise.stages.length > 0) {
                            const stageNames = await Promise.all(
                                enterprise.stages.map(stageId =>
                                    StageService.getStageNameById(stageId)
                                )
                            );
                            return { ...enterprise, stages: stageNames };
                        }
                        return enterprise;
                    })
                );
                setEnterprises(updatedEnterprises);
                setLoading(false);
            })
            .catch(() => {
                setError("Erreur lors de la récupération des listes");
                setLoading(false);
            });
    }, []);

    const handleShowId = (id) => {
        setSelectedEnterpriseId(selectedEnterpriseId === id ? null : id);
    };

    const handleDelete = (id) => {
        EnterpriseService.deleteEnterprise(id)
            .then(() => {
                setEnterprises(enterprises.filter(enterprise => enterprise.id !== id));
            })
            .catch(() => {
                setError(`Error while trying to delete the enterprise ${id}`);
            });
    };

    const handleEnterpriseAdded = (newEnterprise) => {
        setEnterprises([...enterprises, newEnterprise]);
    };

    const handleEnterpriseUpdated = (updatedEnterprise) => {
        setEnterprises(enterprises.map(enterprise =>
            enterprise.id === updatedEnterprise.id ? updatedEnterprise : enterprise
        ));
        setEnterpriseToEdit(null);
    };

    const handleEdit = (enterprise) => {
        setEnterpriseToEdit(enterprise);
    };

    if (loading) return <p>Chargement en cours...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="container">
            <div className="list-container">
                <EnterpriseForm
                    onEnterpriseAdded={handleEnterpriseAdded}
                    enterpriseToEdit={enterpriseToEdit}
                    onEnterpriseUpdated={handleEnterpriseUpdated}
                />
                {enterprises.map(enterprise => (
                    <div key={enterprise.id} className="list-item">
                        <div className="item-header">
                            <h2>{enterprise.name}</h2>
                            <div className="button-group">
                                <button
                                    className="button button-show"
                                    onClick={() => handleShowId(enterprise.id)}>
                                    {selectedEnterpriseId === enterprise.id ? "Masquer" : "Détails"}
                                </button>
                                <button
                                    className="button button-edit"
                                    onClick={() => handleEdit(enterprise)}
                                    disabled={userRole === 'ROLE_STUDENT'}
                                >
                                    Modifier
                                </button>
                                <button
                                    className="button button-delete"
                                    onClick={() => handleDelete(enterprise.id)}
                                    disabled={userRole === 'ROLE_STUDENT'}
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                        {selectedEnterpriseId === enterprise.id && (
                            <div className="item-details">
                                <p>ID : {enterprise.id}</p>
                                <p>Adresse : {enterprise.address}</p>
                                {enterprise.stages.length > 0 ? (
                                    <div>
                                        <p>Stages :</p>
                                        <ul>
                                            {enterprise.stages.map(stageName => (
                                                <li key={stageName}>{stageName}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : (
                                    <p>Aucun stage associé</p>
                                )}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EnterpriseList;