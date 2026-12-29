import logo from './logo.svg';
import './App.css';
import Footer from './Components/Footer';
import { useEffect, useState } from 'react';
import Header from './Components/Header';

function App() {
  const [open, setOpen] = useState(false);
  const [employeeData, setEmployeeData] = useState([]);

  useEffect(() => {
    const fetchEmployeeData = async () => {
      try {
        const response = await fetch('https://api.example.com/employees');
        const data = await response.json();
        // Process the employee data here
        // console.log(data);
        setEmployeeData(data);
      } catch (error) {
        console.error('Error fetching employee data:', error);
      }
    };

    fetchEmployeeData();
  }, []);     
  

  const handleEmployee = (e) => {
    e.preventDefault();
    // alert("You are the best employee of the year");
    setOpen(true);
  }
  return (
    <>
      <Header />
      <main>
        <h1>Best Employee Of The Year</h1>
        <button onClick={(e)=>handleEmployee}>Click Me</button>
      </main>

      {open && (
        <div>
          <table>
            <thead>
              <tr>
                <th>Employee Name</th>
                <th>Employee ID</th>
                <th>Employee Department</th>
              </tr>
            </thead>
            <tbody>
              {employeeData.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.id}</td>
                  <td>{employee.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Footer />
    </>
  );
}

export default App;
