import Menu from '../components/Menu';
import homeIllustration from '../images/image 1.png'

const Cadastro = () => {
  return (
    <>
      <Menu />
      <main>
        <div className='home-div'>
          <h2><span className='pink'>Implemente</span><br/>o seu futuro global agora!</h2>
          <p>Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e encare seu novo desafio profissional, evoluindo em comunidade com os melhores experts.</p>

          <a href='/login' className="home-btn">Começar agora</a>
        </div>
        <div>
          <img src={homeIllustration} />
        </div>
      </main>
    </>
  )
}

export default Cadastro