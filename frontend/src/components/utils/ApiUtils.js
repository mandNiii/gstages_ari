export const handleError = (error, action) => {
    if (error.response) {
        const errorMessage = error.response.data.message || error.response.data || `Une erreur s'est produite lors de ${action}.`;
        console.error(`Error while trying to ${action}:`, errorMessage);
        throw new Error(errorMessage);
    } else if (error.request) {
        console.error(`No response received while trying to ${action}:`, error.request);
        throw new Error("Impossible de contacter le serveur. Veuillez vérifier votre connexion.");
    } else {
        console.error(`Error while trying to ${action}:`, error.message);
        throw new Error("Une erreur inattendue s'est produite. Veuillez réessayer.");
    }
};