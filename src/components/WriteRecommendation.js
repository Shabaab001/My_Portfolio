import React, { Component } from "react";
import { Consumer } from "../context";
import { v4 as uuid } from "uuid";

class WriteRecommendation extends Component {
  state = {
    name: "",
    email: "",
    company: "",
    designation: "",
    recommendationMessage: "",
    submitMessage: "",
    submitMessageTextColor: "",
  };

  onChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  };

  onSubmit = async (handler, event) => {
    event.preventDefault();

    const { name, email, company, designation, recommendationMessage } = this.state;

    this.setState({
      submitMessage: "Sending recommendation...",
      submitMessageTextColor: "text-info",
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "37b0973d-6e05-4fb7-a9c0-e1041be23692",
          subject: "New Recommendation Received",
          name: name,
          email: email,
          company: company,
          designation: designation,
          message: recommendationMessage,
        }),
      });

      const result = await response.json();

      if (result.success) {
        this.setState({
          submitMessage: "",
          name: "",
          email: "",
          company: "",
          designation: "",
          recommendationMessage: "",
        });

        const newRecommendation = {
          id: uuid(),
          name,
          company,
          designation,
          message: recommendationMessage,
        };
        handler("ADD_RECOMMENDATION", newRecommendation);

        window.alert(`Thank you ${name} for the recommendation!`);

        if (this.props.history) {
          this.props.history.push("/");
        } else {
          window.location.href = "/";
        }
      } else {
        throw new Error("Failed");
      }
    } catch (error) {
      this.setState({
        submitMessage: "Oops! Something went wrong. Please try again later :(",
        submitMessageTextColor: "text-danger",
      });
    }
  };

  render() {
    return (
      <Consumer>
        {(value) => {
          const { submitMessage, submitMessageTextColor } = this.state;
          const { handler } = value;
          return (
            <div className="container my-5 py-5">
              <h1 className="font-weight-light text-center py-5">
                <span className="text-info">Thank you! </span>for your taking
                your time
              </h1>
              <div className="row justify-content-center">
                <div className="col-11 col-lg-5">
                  <form onSubmit={this.onSubmit.bind(this, handler)}>
                    <div className="form-group">
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={this.state.name}
                        className="form-control"
                        onChange={this.onChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={this.state.email}
                        className="form-control"
                        onChange={this.onChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">Company / Institution *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="company"
                        value={this.state.company}
                        onChange={this.onChange}
                        required
                      ></input>
                    </div>
                    <div className="form-group">
                      <label htmlFor="designation">Designation *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="designation"
                        value={this.state.designation}
                        onChange={this.onChange}
                        required
                      ></input>
                    </div>
                    <div className="form-group">
                      <label htmlFor="recommendationMessage">
                        Recommendation *
                      </label>
                      <textarea
                        className="form-control"
                        name="recommendationMessage"
                        value={this.state.recommendationMessage}
                        rows="5"
                        onChange={this.onChange}
                        required
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="btn btn-danger float-right"
                    >
                      Lot's of love!
                    </button>
                  </form>
                </div>
              </div>
              <div className="py-5 mx-2 text-center">
                <h5 className={submitMessageTextColor}>{submitMessage}</h5>
              </div>
            </div>
          );
        }}
      </Consumer>
    );
  }
}

export default WriteRecommendation;
