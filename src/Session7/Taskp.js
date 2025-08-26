import React, { Component } from 'react'
import Task2c from './Task2c'

 class Task2p extends Component {
    state={data:"",regno:"",dob1:""}
    uname =(e)=>{
        this.setState({data:e.target.value})
    }
    ureg =(a)=>{
        this.setState({regno:a.target.value})
    }
    udob =(s)=>{
        this.setState({dob1:s.target.value})
    }
  render() {
    return (
      <div>
Name:
<input onChange={this.uname}></input>
<br></br>
<br></br>
Reg NO:
<input onChange={this.ureg}></input>
<br></br><br></br>
dob:
<input onChange={this.udob}></input>

<Task2c name={this.state.data} reg={this.state.regno} dob={this.state.dob1}/>
      </div>
    )
  }
}

export default Task2p