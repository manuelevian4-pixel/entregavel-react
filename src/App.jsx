import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

function App() {
  const habilidades = ['HTML', 'CSS', 'JavaScript', 'React']

  return (
    <>
      <Header />
      <Card titulo="Sobre mim" descricao="Aprendendo programação." />
      <Card titulo="Projeto" descricao="Entregável 1 de React." />
      <Lista itens={habilidades} />
      <Footer />
    </>
  )
}

export default App