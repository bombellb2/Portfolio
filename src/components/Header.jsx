function Header() {
    const proffesion = "Full stack developer";
    const name = "Bartlomiej Ozga";
    return (
        <header className="header">
            <h1>{name}</h1>
            <p>{proffesion}</p>
            <nav>
                <a href='#about'>About</a>
                <a href='#projects'>Projects</a>
                <a href='#contact'>Contact</a>
            </nav>
        </header>
    );
}

export default Header;