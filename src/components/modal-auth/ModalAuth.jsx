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
  const email = useRef("");
  const password = useRef("");
  const [emailRegis, setEmailRegis] = useState("");
  const [passwordRegis, setPasswordRegis] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const { login } = useContext(AuthContext);

  const loginSubmit = async () => {
    let payload = {
      email: email.current.value,
      password: password.current.value,
    };
    await login(payload)
      .then(() => {
        alert("success");
        window.location.href = "/";
      })
      .catch((error) =>
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "ou may be trying to log in with the wrong username or password",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Try Again",
        })
      );
  };
  const navigate = useNavigate();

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
    axios
      .post("http://localhost:3000/auth/register", {
        email: values.email,
        password: values.password,
        confirmPassword: values.password2,
        name: values.username,
      })
      .then(() => {
        // Swal.fire(
        //   'Good job!',
        //   'You clicked the button!',
        //   'success'
        // ).then((result)=>{
        //   if(result.isConfirmed){
        //     window.location.reload();
        //   }
        // })
        // alert("success")
        window.location.href = "/after-register";
      })
      .catch((error) =>
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "The data you entered is invalid",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Try Again",
        })
      );
  };

  //Custom hook call
  const validate = (event, name, value) => {
    //A function to validate each input values

    if (!value) {
      setErrors({
        ...errors,
        [name]: name + " is a required field",
      });
    } else {
      delete errors[name];
    }
    if (name === "email" && !new RegExp(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/).test(values.email)) {
      setErrors({
        ...errors,
        email: "Enter a valid email address",
      });
    } else {
      delete errors[email];
    }
    if (name === "password2" && value !== values.password) {
      setErrors({
        ...errors,
        password2: "Enter a valid password",
      });
    } else {
      delete errors[password];
    }
  };
  // console.log(errors);

  const handleChange = (event) => {
    //To stop default events
    event.persist();

    let name = event.target.name;
    let val = event.target.value;
    validate(event, name, val);
    //Let's set these values in state
    setValues({
      ...values,
      [name]: val,
    });
  };
  // console.log(values);

  const handleSubmit = () => {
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
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "The data you entered is invalid",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Try Again",
      });
    }
  };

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
                }}
              >
                Sign up
              </a>
            </div>
            <button type="button" className="btn-close ms-0" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <h6 className="mb-4">{mode === "Sign In" ? "Sign in to your account" : "Create your account"}</h6>
            <form className="row g-3" method="post" autoComplete="none">
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input type="text" autoComplete="none" placeholder="Username" className="form-control" name="username" onChange={handleChange} required />
                <div className="text-danger">{errors.username && errors.username}</div>
              </div>
              <div className={`col-sm-12 col-md-6 ${mode === "Sign Up" && "d-none"}`}>
                <input type="email" placeholder="Email" className="form-control" ref={email} />
              </div>
              <div className={`col-sm-12 col-md-6 ${mode === "Sign Up" && "d-none"}`}>
                <input type="password" placeholder="*******" className="form-control" ref={password} />
              </div>
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input type="email" placeholder="Email" className="form-control" name="email" onChange={handleChange} required />
                <div className="text-danger">{errors.email && errors.email}</div>
              </div>
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input
                  type="password"
                  id="password"
                  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                  title="Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters"
                  placeholder="*******"
                  className="form-control"
                  name="password"
                  onChange={handleChange}
                  required
                />
                <div className="text-danger">{errors.password && errors.password}</div>
              </div>
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input type="password" placeholder="Confirm Password" className="form-control" name="password2" onChange={handleChange} required />
                <div className="text-danger">{errors.password2 && errors.password2}</div>
              </div>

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
