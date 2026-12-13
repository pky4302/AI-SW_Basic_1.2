import { NavLink } from 'react-router-dom'

function Navigation() {
    return (
        <nav>
            <NavLink to="/">학습 기록 목록</NavLink>
            {' | '}
            <NavLink to="/records/new">기록 등록</NavLink>
        </nav>
    )
}

export default Navigation