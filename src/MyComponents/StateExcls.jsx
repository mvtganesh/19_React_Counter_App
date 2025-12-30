import React, { Component } from 'react'
import './StateExcls.css'
export default class StateExcls extends Component {
  constructor(props){
    super(props);
    this.state={
        count:0,
    }
  }

  handleInc=()=>{
    this.setState({count:this.state.count+=1})
  }
  handleDec=()=>{
    if(this.state.count>0){
        this.setState({count:this.state.count-=1})
    }
  }
  handleRes=()=>{
    this.setState({count:this.state.count=0})
  }

  render(){
    return<>
        <div style={{display:'flex',flexDirection:'column',height:'100vh',animation:'animi1 10s ease 0s infinite'}}>
              <div className='main'>
                    <h1>count : {this.state.count}</h1>
                    <div className='incdec'>
                        <button onClick={this.handleInc}>Increment</button>
                        <button  onClick={this.handleDec}>Decrement</button>
                    </div>
                    <div className='res'>
                        <button onClick={this.handleRes}>Reset</button>
                    </div>
              </div>
        </div>

    </>
  }
}