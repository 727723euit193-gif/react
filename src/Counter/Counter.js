import React, { Component } from 'react'

class Counter extends Component {
    state={count:0}
    add =()=>{
    this.setState({count:this.state.count+1})
    }
    
    sub =()=>{
        this.setState({count:this.state.count-1})
        }
  render() {
    return (
      <div style={{textAlign:"center",backgroundColor:"blue",width:"500px",paddingBottom:"50px",paddingTop:"20px",borderRadius:"20px",}}>
       <h1 style={{color:"white"}} ><u>Count</u></h1>
       <div>
        <button onClick={this.add} style={{cursor:"pointer",backgroundColor:"red",borderRadius:"5px"}}>+</button>
        <h1>{this.state.count}</h1>
        <button onClick={this.sub} style={{cursor:"pointer",backgroundColor:"red",borderRadius:"5px"}}>-</button>
</div>
      </div>
    )
  }
}

export default Counter