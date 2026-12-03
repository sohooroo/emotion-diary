
import './App.css'
import { Routes, Route} from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import Notfound from './pages/Notfound'
import Header from './components/Header'
import Button from './components/Button'


function App() {


  return (
    <div>
      <Header
      title="header"
      leftChild={<Button text="left"/>}
      rightChild={<Button text="right"/>}
      />
      <Button text="123" type="POSITIVE"
      onClick={()=>console.log('positive')}/>
      <Button text="456" type="NEGATIVE"
      onClick={()=>console.log('negative')}/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/new' element={<New/>}/>
        <Route path='/edit/:id' element={<Edit/>}/>
        <Route path='/diary/:id' element={<Diary/>}/>
        <Route path='*' element={<Notfound/>}/>
      </Routes>
    </div>
  )
}

export default App
