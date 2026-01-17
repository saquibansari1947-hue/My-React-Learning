import React, { Component } from 'react'

export class RegComp extends Component {
  render() {
    console.log("Regular Component Render");
    return (
      <div>
        I'm a Regular Component {this.props.name}
      </div>
    )
  }
}

export default RegComp
