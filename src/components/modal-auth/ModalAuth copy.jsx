/* eslint-disable jsx-a11y/anchor-is-valid */
import { useContext, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/BipiLogoBlack.svg";
import Swal from "sweetalert2";
import "./style.css";
import AuthContext from "../shared/AuthContext";
export const ModalAuth = () => {
  const [mode, setMode] = useState("Sign In");
  const [username, setUsername] = useState();
  const [emailRegis, setEmailRegis] = useState();
  const [passwordRegis, setPasswordRegis] = useState();
  const [password2, setPassword] = useState("");
  const emailLogin = useRef("");
  const passwordLogin = useRef("");
  const { login } = useContext(AuthContext);

  const loginSubmit = async () => {
    let payload = {
      email: emailLogin.current.value,
      password: passwordLogin.current.value,
    };
    await login(payload);
  };

  //Form values
  const [values, setValues] = useState({});
  //Errors
  const [errors, setErrors] = useState({});

  const regisSubmit = async (event) => {
    // //initialize formData
    // const formData = new FormData();

    // //append data to formData
    // formData.append('name', name);
    // formData.append('email', emailRegis);
    // formData.append('password', passwordRegis);
    // formData.append('password_confirmation', passwordConfirmation);
    //send data to server
    await axios
      .post("http://localhost:3000/auth/register", {
        email: values.email,
        password: values.password,
        confirmPassword: values.password2,
        name: values.username,
      })
      .then(() => {
        Swal.fireSwal.fire("Good job!", "account registered successfully", "success").then((result) => {
          if (result.isConfirmed) {
            window.location.reload();
          }
        });
      })
      .catch((error) =>
        Swal.fire({
          icon: "error",
          title: error,
          text: "The data you entered is invalid",
          confirmButtonColor: "#DD6B55",
          confirmButtonText: "Yes, I am sure!",
        })
      );
  };

  //Custom hook call
  const validate = (event, name, value) => {
    //A function to validate each input values

    if (value === "" || value === undefined) {
      setErrors({
        ...errors,
        [name]: " is a required field",
      });
    } else {
      delete errors[name];
    }
    if (name === "emailRegis" && !new RegExp(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(values.emailRegis)) {
      setErrors({
        ...errors,
        emailRegis: "Enter a valid email address",
      });
    } else {
      delete errors[emailRegis];
    }
    if (name === "password2" && value !== values.passwordRegis) {
      setErrors({
        ...errors,
        password2: "Enter a valid password",
      });
    } else {
      delete errors[password2];
    }
    console.log(name);
    console.log(value);
  };

  const handleChange = (event) => {
    //To stop default events
    event.persist();
    let name = event.target.name;
    let val = event.target.value;

    // set[name]([name] : val)
    validate(event, name, val);
    //Let's set these values in state
    setValues({
      ...values,
      [name]: val,
    });
    // if (name === username) {
    //   setUsername(values.username);
    // }
  };
  console.log(values);
  console.log(errors);

  const handleFormOnSubmitValidation = (event) => {
    // const {values} = this.useState
    const names = Object.keys(values);
    const errors = {};
    names.forEach((name) => {
      const value = values[name];
      validate(event, name, value);
      // errors[name] = errors
    });
    // return errors
  };
  console.log(values.email);

  const handleSubmit = () => {
    // event.preventDefault()
    // console.log("save")
    // const {values} = this.state
    // const validation = handleFormOnSubmitValidation()
    // const hasError = Object.values(validation).some((item) => item !== false)
    // if(hasError){
    //   this.setState({errors:})
    // }
    // if (values.email === !new RegExp(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(values.email)) {
    //   setErrors({
    //     ...errors,
    //     email: "Enter a valid email address",
    //   });
    // }
    // if (values.password !== values.password) {
    //   setErrors({
    //     password2: "Enter a valid password",
    //   });
    // }
    if (Object.keys(errors).length === 0 && Object.keys(values).length === 4) {
      regisSubmit();
    } else {
      // Swal.fire({
      //   icon: "error",
      //   title: "Oops...",
      //   text: "The data you entered is invalid",
      //   cancelButtonText: "No, cancel plx!",
      // });
      const names = Object.keys(values);
      names.forEach((name) => {
        const value = values.name;
        validate(values, name, values.name);
        console.log(values.name);
        // errors[name] = errors
      });
    }
  };
  console.log(username);
  return (
    <div className="modal modal-login fade position-absolute top-50 start-50 translate-middle" id="authModal" tabIndex="-1" aria-labelledby="authModalLabel" aria-hidden="true" modal="show">
      <div className="modal-dialog modal-lg">
        <div className="modal-content p-2">
          <div className="modal-header">
            <img src={logo} alt="Bipi" width="30px" />
            <div className="m-auto">
              <a href="#" className={`me-4 ${mode === "Sign In" && "text-decoration-none text-dark pe-none"}`} onClick={() => setMode("Sign In")}>
                Sign in
              </a>
              <a
                href="#"
                className={`${mode === "Sign Up" && "text-decoration-none text-dark pe-none"}`}
                onClick={() => {
                  setMode("Sign Up");
                  setValues({ username: "", emailRegis: emailRegis, passwordRegis: passwordRegis, password2 });
                }}
              >
                Sign up
              </a>
            </div>
            <button type="button" className="btn-close ms-0" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <h6 className="mb-4">{mode === "Sign In" ? "Sign in to your account" : "Create your account"}</h6>
            <form className="row g-3">
              {mode === "Sign Up" ? (
                <div id="regis" className="row g-3">
                  <div className="col-sm-12 col-md-6">
                    <input type="text" placeholder="Username" id="username" value={values?.username} className="form-control" name="username" onChange={handleChange} />
                    <div className="text-danger">{errors.username && "username" + errors.username}</div>
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="email" autoComplete="51" placeholder="Email" id="email" className="form-control" name="emailRegis" value={values?.email} onChange={handleChange} required />
                    <div className="text-danger">{errors.emailRegis && errors.emailRegis}</div>
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input
                      type="password"
                      id="password"
                      pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                      title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
                      placeholder="*******"
                      className="form-control"
                      name="passwordRegis"
                      onChange={handleChange}
                      value={values?.passwordRegis}
                      required
                    />
                    <div className="text-danger">{errors.passwordRegis && "password" + errors.passwordRegis}</div>
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="password" value={values?.password2} placeholder="Confirm Password" className="form-control" name="password2" onChange={handleChange} required />
                    <div className="text-danger">{errors.password2 && errors.password2}</div>
                  </div>
                </div>
              ) : (
                <div id="login" className="row g-3">
                  <div className="col-sm-12 col-md-6">
                    <input type="email" name="emailLogin" autocomplete="off" placeholder="Email" className="form-control" ref={emailLogin} />
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="password" name="passwordLogin" autocomplete="off" placeholder="*******" className="form-control" ref={passwordLogin} />
                  </div>
                </div>
              )}

              <div className="d-grid gap-2">
                {mode === "Sign Up" ? (
                  <button type="submit" className="btn btn-primary" onClick={() => handleSubmit()}>
                    Sign Up
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary" onClick={() => loginSubmit()}>
                    Sign In
                  </button>
                )}
              </div>
              <div className="form-check">
                {mode === "Sign In" ? (
                  <div className="d-flex justify-content-between">
                    <div className="">
                      <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                      <label className="form-check-label" htmlFor="exampleCheck1">
                        Remember me
                      </label>
                    </div>
                    <div className="">
                      <a className="text-black" href="#">
                        Forget Password?
                      </a>
                    </div>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </form>
            <div className="strike">
              <span>or sign in with me</span>
            </div>
            <div className="row g-2 mt-3">
              <div className="col-sm-12 col-md-4">
                <a href="#" className="btn btn-outline-dark w-100">
                  <i className="fa-brands fa-facebook"></i>
                  &ensp; <span>Sign with Facebook</span>
                </a>
              </div>
              <div className="col-sm-12 col-md-4">
                <a href="#" className="btn btn-outline-dark w-100">
                  <i className="fa-brands fa-google"></i>
                  &ensp; <span>Sign with Google</span>
                </a>
              </div>
              <div className="col-sm-12 col-md-4">
                <a href="#" className="btn btn-outline-dark w-100">
                  <i className="fa-brands fa-twitter"></i>
                  &ensp; <span>Sign with Twitter</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
