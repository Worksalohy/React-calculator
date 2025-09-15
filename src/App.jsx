import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.scss'

let reminingNum = [];
let firstNum = '';
let needMoreNum = false;
let justFirstNum = false; //It is false if I want the length of my number more than 1
let valForDisplay = ''; //Value only for display
let valForOperationDisplay = [];//Value only for the operation display
let firstValForOperation = ''; //First value for Operation
let resultDisplay = '';
let operator = ''; //Type of mathematical operator
let result = '';
let point = '';

//Function for calculation
const calculation = (numFirst, oper, numSec) => {
  let resultOfOperation;
      if(oper == '/'){
        return resultOfOperation = Number(numFirst) / Number(numSec);
      }else if(oper == 'x'){
        return resultOfOperation = Number(numFirst) * Number(numSec);
      }else if(oper == '-'){
        return resultOfOperation = Number(numFirst) - Number(numSec);
      }else if(oper == '+'){
        return resultOfOperation = Number(numFirst) + Number(numSec);
      }
}

function App() {
  const [toDisplay, setToDisplay] = useState(0);
  const [operationDisplay, setOperationDisplay] = useState('');
  

  const handleClear = () => {
    firstNum = '';
    reminingNum = [];
    valForDisplay = '';
    valForOperationDisplay = [];
    operator = '';
    firstValForOperation = '';
    point = '';
    setToDisplay(0);
    setOperationDisplay('');
    result = '';
  }

  const handleNegative = () => {
    if(result!=='' && /[-]/.test(result)==false){
      result = '-'+result;
      setToDisplay(result);
    }else if(typeof result!=='string'){
      result = result.toString();
      result = result.split('');
      result = result.slice(1,);
      result = result.join('');
      setToDisplay(result);
    }else if(result==''){
      setToDisplay(0);
    }else{
      result = result.split('');
      result = result.slice(1,);
      result = result.join('');
      setToDisplay(result);
    }
  }

  const handleClickNum = (e) => {
    if(firstNum=='' && e.target.innerText==0 && operator=='' || firstNum=='' && e.target.innerText!==0 && operator=='' ){
      if(e.target.innerText == '.'){//Managing '.'
        firstNum = '0.'
      }else{
        firstNum = e.target.innerText;
      }
      justFirstNum = true;
      setToDisplay(firstNum);
      setOperationDisplay(firstNum);
      if(e.target.innerText!==0){//This exist for diminish the number of condition.
        needMoreNum = true;
      }
    }else if(firstNum==0 && e.target.innerText==0 && operator!=='' || firstNum!=='0' && e.target.innerText!==0 && operator!=='' || firstNum==0 && e.target.innerText=='.' && firstNum!=='0.'){
      valForOperationDisplay.push(firstValForOperation);
      valForOperationDisplay.push(operator);
      firstValForOperation = '';
      operator = '';
      justFirstNum = true;
      if(e.target.innerText=='.' && firstNum!=='0.'){
        firstNum = '0.';
      }else if(firstNum!=='0.'){
        firstNum = e.target.innerText;
      }
      valForDisplay = '';
      setToDisplay(firstNum);
      setOperationDisplay(valForOperationDisplay.join('')+firstNum);
    }else if(firstNum==0 && e.target.innerText!==0 && e.target.innerText!=='.' && valForOperationDisplay.length>0 && point=='' && firstNum!=='0.'/*|| firstNum!=='0' && e.target.innerText!==0 && valForOperationDisplay.length>0*/){
      firstNum = e.target.innerText;
      valForOperationDisplay.push(firstValForOperation);
      valForOperationDisplay.push(operator);
      firstValForOperation = '';
      operator = '';
      valForDisplay = '';
      justFirstNum = true;
      setToDisplay(firstNum);
      setOperationDisplay(valForOperationDisplay.join('')+firstNum);
    }else if(firstNum!=='0' && needMoreNum==true || firstNum=='0.'){
      if(point!==''){
        firstNum=point;
      }
      if(e.target.innerText=='.' && /[.]/.test(valForDisplay)==false && firstNum!=='0.' || e.target.innerText!=='.'){
        reminingNum.push(e.target.innerText);
        valForDisplay = firstNum + reminingNum.join('');
      }
      //valForDisplay = firstNum + reminingNum.join('');
      justFirstNum = false;
      setToDisplay(valForDisplay);
      if(valForOperationDisplay.length==0){
        setOperationDisplay(valForDisplay);
      }else{
        setOperationDisplay(valForOperationDisplay.join('')+valForDisplay);
      }
      operator = '';
    }else if(valForOperationDisplay.length>0 && e.target.innerText=='.'){
      if(firstNum!=='0.' && valForDisplay!=='' && /[.]/.test(firstNum)==false){
        setToDisplay(valForDisplay+e.target.innerText);
        setOperationDisplay(valForOperationDisplay.join('')+valForDisplay+e.target.innerText);
        firstNum = valForDisplay+'.';
        reminingNum = [];
      }else if(firstNum!=='0.' && justFirstNum==true && /[.]/.test(firstNum)==false){
        setToDisplay(firstNum+e.target.innerText);
        setOperationDisplay(valForOperationDisplay.join('')+firstNum+e.target.innerText)
        point = firstNum+e.target.innerText;
      }
    }else if(valForOperationDisplay.length && e.target.innerText=='.' && firstNum=='0'){
        firstNum = '0.';
        setToDisplay(firstNum);
        setOperationDisplay(valForOperationDisplay.join('')+firstNum);
    }
  }

  const handleOperator = (e) => {
    if(firstNum==0 && valForOperationDisplay.length==0 && justFirstNum==true || firstNum!==0 && valForOperationDisplay.length==0 && justFirstNum==true){
      operator = e.target.innerText;
      firstValForOperation = firstNum;
      setToDisplay(operator);
      setOperationDisplay(firstValForOperation+operator);
    }else if(valForDisplay!=='' && result=='' || justFirstNum==false && result==''){
      operator = e.target.innerText;
      firstValForOperation = valForDisplay;
      reminingNum = [];
      setToDisplay(operator);
      if(valForOperationDisplay.length==0){
        setOperationDisplay(firstValForOperation+operator);
      }else{
        setOperationDisplay(valForOperationDisplay.join('')+firstValForOperation+operator);
      }
      firstNum='' 
      point = '';
    }else if(firstNum==0 && valForOperationDisplay.length>0 && result=='' || firstNum!==0 && valForOperationDisplay.length>0 && result==''){
      operator = e.target.innerText;
      firstValForOperation = firstNum;
      setToDisplay(operator);
      setOperationDisplay(valForOperationDisplay.join('')+firstValForOperation+operator);
    }else if(result!==''){
      firstValForOperation = result;
      operator = e.target.innerText;
      setToDisplay(operator);
      setOperationDisplay(firstValForOperation+e.target.innerText);
      reminingNum = [];
      result = '';
      needMoreNum = true;
    }
  }

  const handleEquale = (e) => {
    if(firstNum == '' && valForOperationDisplay == ''){
      setToDisplay(e.target.innerText);
      setOperationDisplay(e.target.innerText);
    }else if(firstNum !== '' && valForDisplay == '' && valForOperationDisplay == ''){
      setToDisplay(firstNum);
      setOperationDisplay(firstNum+e.target.innerText+firstNum);
    }else if(valForDisplay !== '' && valForOperationDisplay == ''){
      setToDisplay(valForDisplay);
      setOperationDisplay(valForDisplay+e.target.innerText+valForDisplay);
    }else if(valForOperationDisplay.length > 0){
      if(valForDisplay==''){
        valForOperationDisplay.push(firstNum);
      }else{
        valForOperationDisplay.push(valForDisplay);
      }
      resultDisplay = valForOperationDisplay.join('');
      while(valForOperationDisplay.length>1){
        if(valForOperationDisplay.indexOf('x')!==-1){
          while(valForOperationDisplay.indexOf('x')!==-1){
            result = calculation(valForOperationDisplay[valForOperationDisplay.indexOf('x')-1], valForOperationDisplay[valForOperationDisplay.indexOf('x')], valForOperationDisplay[valForOperationDisplay.indexOf('x')+1]);
            valForOperationDisplay.splice(valForOperationDisplay.indexOf('x')-1, 3, result);
          }
        }else if(valForOperationDisplay.indexOf('/')!==-1){
          while(valForOperationDisplay.indexOf('/')!==-1){
            result = calculation(valForOperationDisplay[valForOperationDisplay.indexOf('/')-1], valForOperationDisplay[valForOperationDisplay.indexOf('/')], valForOperationDisplay[valForOperationDisplay.indexOf('/')+1]);
            valForOperationDisplay.splice(valForOperationDisplay.indexOf('/')-1, 3, result);
          }
        }else if(valForOperationDisplay.indexOf('-')!==-1){
          while(valForOperationDisplay.indexOf('-')!==-1){
            result = calculation(valForOperationDisplay[valForOperationDisplay.indexOf('-')-1], valForOperationDisplay[valForOperationDisplay.indexOf('-')], valForOperationDisplay[valForOperationDisplay.indexOf('-')+1]);
            valForOperationDisplay.splice(valForOperationDisplay.indexOf('-')-1, 3, result);
          }
        }else if(valForOperationDisplay.indexOf('+')!==-1){
          while(valForOperationDisplay.indexOf('+')!==-1){
            result = calculation(valForOperationDisplay[valForOperationDisplay.indexOf('+')-1], valForOperationDisplay[valForOperationDisplay.indexOf('+')], valForOperationDisplay[valForOperationDisplay.indexOf('+')+1]);
            valForOperationDisplay.splice(valForOperationDisplay.indexOf('+')-1, 3, result);
          }
        }
      }
      setToDisplay(result);
      setOperationDisplay(resultDisplay+' '+e.target.innerText+' '+result);
      firstNum = '';
      reminingNum = [];
      valForDisplay = '';
      valForOperationDisplay = [];
      operator = '';
      point = '';
      needMoreNum = false;
      justFirstNum = false;
    }
  }

  return (
    <>
      <div id='main'>
        <div id='calculator-container'>
          <div id='display'>
            <div id='calculation-display' className='value-of-display'>{operationDisplay}</div>
            <div id='user-input' className='value-of-display'>{toDisplay}</div>
          </div>
          <div className='section'>
            <button id='clear' onClick={handleClear}>AC</button>
            <button id='negative' onClick={handleNegative}>+/-</button>
            <button id='percent'>%</button>
            <button id='divide' onClick={handleOperator}>/</button>
          </div>
          <div className='section'>
            <button id='seven' onClick={handleClickNum}>7</button>
            <button id='eight' onClick={handleClickNum}>8</button>
            <button id='nine' onClick={handleClickNum}>9</button>
            <button id='multiply' onClick={handleOperator}>x</button>
          </div>
          <div className='section'>
            <button id='four' onClick={handleClickNum}>4</button>
            <button id='five' onClick={handleClickNum}>5</button>
            <button id='six' onClick={handleClickNum}>6</button>
            <button id='subtract' onClick={handleOperator}>-</button>
          </div>
          <div className='section'>
            <button id='one' onClick={handleClickNum}>1</button>
            <button id='two' onClick={handleClickNum}>2</button>
            <button id='three' onClick={handleClickNum}>3</button>
            <button id='add' onClick={handleOperator}>+</button>
          </div>
          <div className='section'>
            <button id='decimal' onClick={handleClickNum}>.</button>
            <button id='zero' onClick={handleClickNum}>0</button>
            <button id='equals' onClick={handleEquale}>=</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App