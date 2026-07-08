import styles from "../../pages/Auth/Auth.module.css";

const InputField = ({ label, type = "text", name, value, onChange, placeholder }) => {
    return (
        <div className={styles.inputGroup}>
            <label>{label}</label>
            <input
                type={type}
                name={name}   
                value={value || ""}
                onChange={onChange}
                placeholder={placeholder}
            />
        </div>
    );
};

export default InputField;