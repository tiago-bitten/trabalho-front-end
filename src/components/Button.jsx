import '../styles/Button.css';

/**
 * Botão padrão da aplicação.
 * `variant` define a classe visual; `htmlType` define o type do HTML (padrão "button").
 */
const Button = ({ children, onClick, variant, htmlType = 'button' }) => {
    return (
        <button type={htmlType} className={variant} onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;
