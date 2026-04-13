import Header from './components/Header';
import Users from './components/Users';
import UserForm from './components/UserForm';
import './App.css';

function App() {
  return (
    <div>
        <Header />
        <div className='container' >
        	<Users />
        	<UserForm />
        </div>
    </div>
  );
}

export default App;
