import Menu from "../components/Menu";
import LoginMenu from "../components/LoginForm";

const Login = () => {
  return (
    <>
      <Menu />
      <main>
        <div>
          <h2>
            A plataforma para você aprender com experts, dominar as principais
            tecnologias e entrar mais rápido nas empresas mais desejadas.
          </h2>
        </div>
        <div className="div-form">
          <h2>Faça seu login</h2>
          <p>Faça seu login e make the change._</p>
          <LoginMenu />
          <div className="login-actions">
            <a href="/">Esqueci minha senha</a>
            <a href="/cadastro">Criar conta</a>
          </div>
        </div>
      </main>
    </>
  );
};

export default Login;
