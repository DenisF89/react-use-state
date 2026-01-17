import { useState } from 'react';
import languages from './languages.js';
import Card from './components/Card.jsx';
import Btn from './components/Btn.jsx';

function App() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const click = (i)=>{
    return () => {setSelectedIndex(selected => i)}
  }

  return (
    <>
      <h1>Learn Web Development</h1>
      <div className="navbar">
        {languages.map((btn,index) => {
              return(
                <Btn  click = {click} 
                      selected = {selectedIndex} 
                      data = {languages} 
                      i = {index} 
                      key = {btn.id} />
              );
          }
          )}
      </div>
      <Card i={selectedIndex} data={languages} />
    </>
  )
}

export default App
