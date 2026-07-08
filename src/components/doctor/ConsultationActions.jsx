import "../../styles/consultationActions.css";

const ConsultationActions = ({
    loading,
    onSave
}) => {

    return (

        <div className="consultation-actions">

            <button
                className="consultation-save-btn"
                disabled={loading}
                onClick={onSave}
            >

                {

                    loading
                        ? "Saving Consultation..."
                        : "Complete Consultation"

                }

            </button>

        </div>

    );

};

export default ConsultationActions;