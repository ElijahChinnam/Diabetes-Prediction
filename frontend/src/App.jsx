import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {

  const [loading, setLoading] = useState(false);

  function validate(glucose, bmi, age, pregnancies) {

    let valid = true;

    if (isNaN(glucose)) {
      document.getElementById('error-glucose').innerHTML = "*Required";
      valid = false;
    }
    if (isNaN(bmi)) {
      document.getElementById('error-bmi').innerHTML = "*Required";
      valid = false;
    }
    if (isNaN(age)) {
      document.getElementById('error-age').innerHTML = "*Required";
      valid = false;
    }
    if (isNaN(pregnancies)) {
      document.getElementById('error-pregnancies').innerHTML = "*Required";
      valid = false;
    }

    return valid;
  }

  async function predict() {

    const glucose = parseFloat(document.getElementById('glucose').value);
    const bmi = parseFloat(document.getElementById('bmi').value);
    const age = parseFloat(document.getElementById('age').value);
    const pregnancies = parseFloat(document.getElementById('pregnancies').value);
    
    let valid = validate(glucose, bmi, age, pregnancies);
    
    if (!valid) {
      return;
    }

    document.getElementById('error-glucose').innerHTML = "";
    document.getElementById('error-bmi').innerHTML = "";
    document.getElementById('error-age').innerHTML = "";
    document.getElementById('error-pregnancies').innerHTML = "";
    
    setLoading(true);
    document.getElementById('diabetes').innerHTML = "";
    document.getElementById('note').innerHTML = "";
    
    setTimeout(async () => {
      try {
        const response = await axios.get(`http://localhost:8000/predictDiabetes?glucose=${glucose}&bmi=${bmi}&age=${age}&pregnancies=${pregnancies}`);
        setLoading(false);
        console.log(response);
        document.getElementById('diabetes').innerHTML = "Model Prediction: " + response.data;
      } catch (error) {
        console.log(error);
      }      
      setTimeout(()=>{
        document.getElementById('note').innerHTML += "Note: This model is only 86.48648648648648% accurate.";
      }, 1000);
    }, 1700);
    

  }

  return (
    <>
      <div className='w-screen h-screen flex flex-col justify-center items-center'>
        
        <form action="" className='border p-5 rounded bg-white w-1/2 text-2xl'>
          <h1 className='text-center'>Enter your details</h1>
          <div className='flex flex-col m-1'>
            <label htmlFor="glucose" className='grow'>Glucose:</label>
            <input type="text" className='border bg-white rounded p-1' id='glucose'/>
            <p id='error-glucose' className='text-red-500'></p>
          </div>
          <div className='flex flex-col m-1'>
            <label htmlFor="bmi" className='grow'>BMI:</label>
            <input type="text" className='border bg-white rounded p-1' id='bmi'/>
            <p id='error-bmi' className='text-red-500'></p>
          </div>
          <div className='flex flex-col m-1'>
            <label htmlFor="age" className='grow'>Age:</label>
            <input type="text" className='border bg-white rounded p-1' id='age'/>
            <p id='error-age' className='text-red-500'></p>
          </div>
          <div className='flex flex-col m-1'>
            <label htmlFor="pregnancies" className='grow'>Pregnancies:</label>
            <input type="text" className='border bg-white rounded p-1' id='pregnancies'/>
            <p id='error-pregnancies' className='text-red-500'></p>
          </div>
        </form>

        <div className='mt-2'>
          <button className='p-1 bg-blue-700 text-white rounded hover:bg-blue-500 hover:cursor-pointer' onClick={predict}>Predict</button>
        </div>

        <div className='mt-2'>
          <p id='diabetes' className='text-2xl'></p>
        </div>
        
        <div className='mt-2'>
          <p id='note' className='text-2xl'></p>
        </div>

        {loading && <div className="text-center">
          <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-black mx-auto"></div>
          <div className="loader"></div>
          <p className="text-zinc-600 dark:text-zinc-400">
            Please Wait while the model is predicting.
          </p>
        </div>}

      </div>
    </>
  )
}

export default App