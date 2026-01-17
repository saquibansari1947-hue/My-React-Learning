import React, { Component } from 'react'
import BellA from "./off.jpg"
import BellB from "./on.webp"

class NewComp extends Component {
    constructor(props) {
        super(props)

        this.state = {
            message: "Subcribe to Iqra Technology",
            button: "Subscribe",
            ImageURL: BellA
        }
    }
    styles = {
        fontStyle: "italic",
        color: "red"
    }
    ButtonChange = () => {
        this.setState({
            message: "Hit the bell icon to never miss an update",
            button: "Subscribed"
        });
        setTimeout(() => {
            this.setState({
                message: "Subcribe to Iqra Technology",
                button: "Subscribe"
            });
        }, 3000)
    }
    ImageChange = () => {
        this.setState({
            ImageURL: BellB,
            message: "Thank You! Happy Learning!"
        });
    }
    render() {
        return (
            <div className='App'>
                <h3 style={this.styles}>{this.state.message}</h3>
                <button onClick={this.ButtonChange}>{this.state.button}</button>
                <p />
                <img src={this.state.ImageURL} alt="" width={50} height={50}
                onClick={this.ImageChange} />
            </div>
        )
    }
}

export default NewComp
