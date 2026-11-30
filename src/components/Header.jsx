import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import Button from './Button';
import '../styles/Header.css';

const Header = () => {
    const { isAuthenticated, logout } = useContext(AuthContext);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <Link to="/products">Sistema</Link>
                </div>
                <nav className={`nav ${menuOpen ? 'open' : ''}`}>
                    <ul>
                        {!isAuthenticated ? (
                            <>
                                <li>
                                    <Link to="/login">Entrar</Link>
                                </li>
                                <li>
                                    <Link to="/register">Criar conta</Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link to="/products">Produtos</Link>
                                </li>
                                <li>
                                    <Link to="/categories">Categorias</Link>
                                </li>
                                <li>
                                    <Link to="/sales">Vendas</Link>
                                </li>
                                <li>
                                    <Button onClick={handleLogout}>Sair</Button>
                                </li>
                            </>
                        )}
                    </ul>
                </nav>
                <div className="menu-toggle" onClick={toggleMenu}>
                    &#9776;
                </div>
            </div>
        </header>
    );
};

export default Header;
