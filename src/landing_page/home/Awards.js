import React from 'react';
 function Awards() {
    return (
        <div className='container mt-5'>
           <div className='row'>
                <div className='col-6 p-5 '>
                  <img src='/media/images/largestBroker.svg' alt='ecosystem'/>
                </div>
                <div className='col-6 p-5 mt-3'>
                 <h1>Largest stock broker in india</h1>
                 <p>2+ million Zerodha clients contribute to over 15% of all retail order volumes of India daily by trading and investing in</p>
                    <div className='row mt-5 mb-3'>
                      <div className='col-6'>
                        <ul>
                    <li>
                      <p>Features and options</p>
                    </li>
                    <li>
                     <p>Commodity derivatives</p>
                    </li>
                    <li>
                    <p>Currency derivatives</p>
                    </li>
                 </ul>

                      </div>
                   
                      <div className='col-6'>
                        <ul>
                    <li>
                      <p>Stocks and IPO's</p>
                    </li>
                    <li>
                     <p>Commodity derivatives</p>
                    </li>
                    <li>
                    <p>Currency derivatives</p>
                    </li>
                 </ul>

                    
                    </div>
                    </div>
                 <img src='\media\images\pressLogos.png'alt="presslogo"style={{width:"95%"}}/>
                </div>
           </div>
        </div>
      );
 }
 
 export default Awards;