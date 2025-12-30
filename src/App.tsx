import './App.css'
import Header from './components/organism/Header'
import Footer from './components/organism/Footer'
import Main from './components/Main'

function App() {

  return (
    <div className='flex flex-col h-screen'>
    <Header/>
    <Main/>
    <Footer/>
    </div>
  )
}

export default App
