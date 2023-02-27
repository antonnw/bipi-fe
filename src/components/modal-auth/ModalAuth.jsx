/* eslint-disable jsx-a11y/anchor-is-valid */
import { useContext, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/BipiLogoBlack.png";

import "./style.css";
import AuthContext from "../shared/AuthContext";
export const ModalAuth = () => {
  const [mode, setMode] = useState("Sign In");
  const [name, setName] = useState("");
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
    await login(payload);
  };

  const regisSubmit = async () => {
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
        email: emailRegis,
        password: passwordRegis,
        confirmPassword: passwordConfirmation,
        name: name,
      })
      .then(() => {
        window.location.reload();
      })
      .catch((error) => {
        //assign error to state "validation"
        alert(error.response?.data);
      });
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
              <a href="#" className={`${mode === "Sign Up" && "text-decoration-none text-dark pe-none"}`} onClick={() => setMode("Sign Up")}>
                Sign up
              </a>
            </div>
            <button type="button" className="btn-close ms-0" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <h6 className="mb-4">{mode === "Sign In" ? "Sign in to your account" : "Create your account"}</h6>
            <form className="row g-3">
              {mode === "Sign Up" ? (
                <>
                  <div className="col-sm-12 col-md-6">
                    <input type="text" placeholder="Name" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="email" placeholder="Email" className="form-control" value={emailRegis} onChange={(e) => setEmailRegis(e.target.value)} />
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="password" placeholder="*******" className="form-control" value={passwordRegis} onChange={(e) => setPasswordRegis(e.target.value)} />
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="password" placeholder="Confirm Password" className="form-control" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} />
                  </div>
                </>
              ) : (
                <>
                  <div className="col-sm-12 col-md-6">
                    <input type="email" placeholder="Email" className="form-control" ref={email} />
                  </div>
                  <div className="col-sm-12 col-md-6">
                    <input type="password" placeholder="*******" className="form-control" ref={password} />
                  </div>
                </>
              )}

              <div className="d-grid gap-2">
                {mode === "Sign Up" ? (
                  <button type="submit" className="btn btn-primary" onClick={() => regisSubmit()}>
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
