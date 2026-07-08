import styles from "../../pages/Auth/Auth.module.css";

const RoleSelector = ({ selected, setSelected }) => {
    const roles = ["Admin", "Doctor", "Patient"];

    return (
        <div className={styles.roleContainer}>
            {roles.map((role) => (
                <button
                    key={role}
                    className={`${styles.roleBtn} ${selected === role ? styles.active : ""
                        }`}
                    onClick={() => setSelected(role)}
                >
                    {role}
                </button>
            ))}
        </div>
    );
};

export default RoleSelector;