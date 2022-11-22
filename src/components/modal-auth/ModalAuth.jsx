/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from "react";

import logo from "../../assets/images/BipiLogoBlack.png";

import "./style.css";

export const ModalAuth = () => {
  const [mode, setMode] = useState("Sign In");

  return (
    <div
      className="modal modal-login fade position-absolute top-50 start-50 translate-middle"
      id="authModal"
      tabIndex="-1"
      aria-labelledby="authModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content p-2">
          <div className="modal-header">
            <img src={logo} alt="Bipi" width="30px" />
            <div className="m-auto">
              <a
                href="#"
                className={`me-4 ${
                  mode === "Sign In" &&
                  "text-decoration-none text-black pe-none"
                }`}
                onClick={() => setMode("Sign In")}
              >
                Sign in
              </a>
              <a
                href="#"
                className={`${
                  mode === "Sign Up" &&
                  "text-decoration-none text-black pe-none"
                }`}
                onClick={() => setMode("Sign Up")}
              >
                Sign up
              </a>
            </div>
            <button
              type="button"
              className="btn-close ms-0"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <h6 className="mb-4">
              {mode === "Sign In"
                ? "Sign in to your account"
                : "Create your account"}
            </h6>
            <form className="row g-3">
              {mode === "Sign Up" && (
                <div className="col-sm-12 col-md-6">
                  <input
                    type="text"
                    placeholder="Name"
                    className="form-control"
                  />
                </div>
              )}
              <div className="col-sm-12 col-md-6">
                <input
                  type="email"
                  placeholder="Email"
                  className="form-control"
                />
              </div>
              <div className="col-sm-12 col-md-6">
                <input
                  type="password"
                  placeholder="Password"
                  className="form-control"
                />
              </div>
              {mode === "Sign Up" && (
                <div className="col-sm-12 col-md-6">
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="form-control"
                  />
                </div>
              )}
              <div className="d-grid gap-2">
                <button type="submit" className="btn btn-primary">
                  {mode}
                </button>
              </div>
              <div className="form-check">
                {mode === "Sign In" ? (
                  <div className="d-flex justify-content-between">
                    <div className="">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="exampleCheck1"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="exampleCheck1"
                      >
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
