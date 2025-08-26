import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
//import App from './App';
import reportWebVitals from './reportWebVitals';
import Functionalcomp from './Components/Functional-comp';
import Classcomp from './Components/Class-comp';

import List from './Session8/List';
import Array from './Session8/Array';
import Testing from './Session9/Testing';
import Counter from './Counter/Counter';

import Parent from './Props/Parent';
import Practise1 from './MaterialUI/Practise1';
import Configuration from './Configuration/Configuration';
import DummyApi from './ApiHandling/DummyApi';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

   

   <DummyApi/>
   
   
  
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
