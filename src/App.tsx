import './App.scss'
import FormDados from './components/FormDados'
import logo from './assets/logo Clinica DM.png'
import SelectProfessional from './components/SelectProfessional'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MensagemPendente from './components/subcomponents/MensagemPendente'
import MensagemFalha from './components/subcomponents/MensagemFalha'
import MensagemSucesso from './components/subcomponents/MensagemSucesso'

function App() {
 
  return (
    <>
    <div className='divlogo'>
       <img src={logo} className='logo' alt='logo'/>
    </div>      
     <Router>
      <Routes>
        <Route path='/' element={<SelectProfessional/>}/>
        <Route path='/primeira-consulta' element={<FormDados/>}/>
        <Route path='/pagamento/erro' element={<MensagemFalha/>}/>
        <Route path='/pagamento/pendente' element={<MensagemPendente/>}/>
        <Route path='/pagamento/sucesso' element={<MensagemSucesso/>}/>
      </Routes>
     </Router>    
    </>
  )
}

export default App
