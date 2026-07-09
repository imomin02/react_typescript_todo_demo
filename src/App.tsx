import './App.css'
import AddTodo from './components/AddTodo'
import Navbar from './components/navbar'
import Todos from './components/todos'
import "./App.css"
function App() {


  return (
    <>
      <main>
        <h2>Todo React + Typescript</h2>
        <Navbar />
        <AddTodo />
        <Todos />
      </main>
    </>
  )
}

export default App
