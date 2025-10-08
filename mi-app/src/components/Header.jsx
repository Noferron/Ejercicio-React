import { Link } from 'react-router-dom';
import './Header.css'

function Header(){
    return (
        <header>
            <h1>Buenas tardes. Esta es mi primera vez en React</h1>
            <input type="text" placeholder='Saludame' />
            <button>Saludame</button>
       </header>
    );
    
}
export default Header;