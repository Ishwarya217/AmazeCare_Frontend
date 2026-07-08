import { FaSearch } from "react-icons/fa";
import "../../styles/historyFilters.css";

const HistoryFilters = ({ onSearch }) => {

    return (

        <div className="doctor-history-filter-bar">

            <div className="doctor-history-search">

                <FaSearch className="doctor-history-search-icon" />

                <input
                    type="text"
                    placeholder="Search patient, diagnosis or doctor..."
                    onChange={(e) => onSearch(e.target.value)}
                />

            </div>

        </div>

    );
};

export default HistoryFilters;