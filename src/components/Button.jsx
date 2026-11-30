import '../styles/Button.css';

/**
 * `variant` define a classe CSS do botão; `htmlType` define o atributo type (padrão `button`,
 * para não enviar formulários sem querer).
 */
const Button = ({ children, onClick, variant, htmlType = 'button' }) => {
    return (
        <button type={htmlType} className={variant} onClick={onClick}>
            {children}
        </button>
    );
};

export default Button;
