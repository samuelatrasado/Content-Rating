import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0
    };
  }

  handleLike = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1
    }));
  };

  handleDislike = () => {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1
    }));
  };

  render() {
    return (
      <div className='content-rating'>
        <p id="reactInfo">
           Web development is the process of creating and maintaining websites and web applications. 
          It involves designing the structure, coding functionality, and ensuring smooth interaction 
          between users and the system. Web development can be divided into front-end development, 
          which focuses on the visual and interactive parts of a website, and back-end development, 
          which deals with server-side logic, databases, and application functionality. Full-stack 
          developers work on both areas, ensuring seamless integration between client and server. 
          As technology evolves, modern web development also includes responsive design, security 
          practices, performance optimization, and integration with emerging tools and frameworks.
        </p>

        <div className='rating-buttons'>
          <button className='like-button' onClick={this.handleLike}>
            Like ({this.state.likes})
          </button>

          <button className='dislike-button' onClick={this.handleDislike}>
            Dislike ({this.state.dislikes})
          </button>
        </div>
      </div>
    );
  }
}

export default ContentRating;
