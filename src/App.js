
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import GetProductComponent from './components/GetProductComponent';
import AddProductComponent from './components/AddProductComponent';
import SignInComponent from './components/SignInComponent';
import SignUpComponent from './components/SignUpComponent';
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js"
import { useState } from 'react';
import makepayment from"./components/MakePaymentComponent"
import MakePaymentComponent from './components/MakePaymentComponent';
function App() {

  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="App">
          
          <header className="App-header">
            <h1>TASTE-BITE</h1>
          </header>

          <Routes>
            <Route path='/' element={<GetProductComponent/>}/>
            <Route path='/addproduct' element={<AddProductComponent/>}/>
            <Route path='/signup' element={<SignUpComponent/>}/>
            <Route path='/signin' element={<SignInComponent/>}/>
            <Route path='/makepayment' element={<MakePaymentComponent/>}/>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
