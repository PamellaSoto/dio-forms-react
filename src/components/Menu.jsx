import dioLogo from '../images/logo-dio 1.png';
const Menu = () => {
  return (
    <header>
      <img src={dioLogo} alt="" />
      <nav>
        <a href="/">Home</a>
        <a className="nav__item" href="/login">Entrar</a>
        <a className="nav__item" href="/cadastro">Cadastro</a>
      </nav>
    </header>
  ) 
}

export default Menu