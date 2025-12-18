import { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localstorage'
import { AuthContext } from './context/AuthProvider'




function App() {



const [user, setUser] = useState(null);

const[loggedInUserData,setLoggedInUserData]=useState(null);


const authdata = useContext(AuthContext);

useEffect(()=>{
  const loggedInUser = localStorage.getItem('loggedInUser')

  if(loggedInUser){
    const userData = JSON.parse(loggedInUser)
    setUser(userData.role)
    setLoggedInUserData(userData.data)
  }
},[])

  



const handleLogin=(email, password)=>{
  
  
  
  if(email === "admin@me.com" && password === "123"){
    
    setUser('admin');
    localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}));
    return;
  }
  
  if(!authdata){
    console.log("✗ No authdata available");
    alert("System loading, please try again");
    return;
  }
  
  if(!authdata.employees){
    console.log("✗ No employees in authdata");
    alert("Employee data not loaded");
    return;
  }
  

  
  const employee = authdata.employees.find(emp => {
    console.log("Checking employee:", emp.email, emp.pass);
    return emp.email === email && emp.pass === password;
  });
  

  
  if(employee){
    console.log("✓ Employee login successful");
    setUser('employee');
    setLoggedInUserData(employee);
    localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}));
  }
  else {
    console.log("✗ Invalid credentials - no matching employee");
    alert("Invalid credentials");
  }
}

const handleLogout = () => {
  localStorage.removeItem('loggedInUser');
  setUser(null);
  setLoggedInUserData(null);
}





  return (
    <>
    {!user ? <Login handleLogin={handleLogin} /> : null}
    {user === 'admin' ? <AdminDashboard changeUser={handleLogout} /> : null}
    {user === 'employee' ? <EmployeeDashboard changeUser={handleLogout} data={loggedInUserData} /> : null}
    
    </>
  )
}

export default App
