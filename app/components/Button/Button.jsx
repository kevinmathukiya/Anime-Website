import styles from './Button.module.css';

const Button = ({
    children,
    onClick,
    type = "button",
    className = "",
    variant = "primary",
    size = "medium",
    left,
    right,
    fullWidth = false,
    disabled = false,
    ...rest
}) => {
    const baseClasses = `${styles.button} ${styles[variant]} ${styles[size]} ${fullWidth ? styles.fullWidth : ''} ${disabled ? styles.disabled : ''} rounded-md transition-all flex items-center justify-center`;

    return (
        <button
            type={type}
            className={`${baseClasses} ${className}`}
            onClick={onClick}
            disabled={disabled}
            {...rest}
        >
            {left && <span className={`${styles.buttonIcon} ${styles.leftIcon} mr-2`}>{left}</span>}
            <span className={styles.buttonText}>{children}</span>
            {right && <span className={`${styles.buttonIcon} ${styles.rightIcon} ml-2`}>{right}</span>}
        </button>
    );
}

export default Button;