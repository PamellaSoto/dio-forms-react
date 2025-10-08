import Menu from "../components/Menu";
import CadastroForm from "../components/CadastroForm";

const Cadastro = () => {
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
          <h2>Comece agora grátis</h2>
          <p>Crie sua conta e make the change._</p>
          <CadastroForm />
          <p>
            Ao clicar em "criar minha conta", declaro que aceito as
            Políticas de Privacidade e os Termos de Uso da DIO.
          </p>
          <p className="p-bold">
            Já tenho conta. <a href="/login">Fazer login</a>
          </p>
        </div>
      </main>
    </>
  );
};

export default Cadastro;
