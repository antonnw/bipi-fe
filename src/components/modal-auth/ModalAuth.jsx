/* eslint-disable jsx-a11y/anchor-is-valid */
import { useContext, useEffect, useRef, useState } from "react";
import logo from "../../assets/images/BipiLogoBlack.svg";
import Swal from "sweetalert2";
import "./style.css";
import AuthContext from "../shared/AuthContext";
import * as authData from "../../data/auth";
import { BASE_URL } from "../../config/config";
import axios from "axios";

export const ModalAuth = () => {
  const [mode, setMode] = useState("Sign In");
  const [isSubmit, setIsSubmit] = useState(false);
  const username = useRef("");
  const email = useRef("");
  const password = useRef("");
  const { login } = useContext(AuthContext);

  const [externalPopup, setExternalPopup] = useState(null);

  const loginSubmit = async () => {
    let payload = {
      email: email.current.value,
      password: password.current.value,
    };
    await login(payload)
      .then(() => {
        window.location.href = "/";
      })
      .catch((error) =>
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "You may be trying to log in with the wrong username or password",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Try Again",
        })
      );
  };

  //Form values
  const [values, setValues] = useState({});
  //Errors
  const [errors, setErrors] = useState({});

  const regisSubmit = async (event) => {
    setIsSubmit(true)
    await authData.register({
        email: values.email,
        password: values.password,
        confirmPassword: values.password2,
        name: values.name,
        username: values.username
      })
      .then( async (res) => {
        setIsSubmit(false)
        if (res?.code === 400) {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: res?.data?.message,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Try Again",
          })
          return;
        }
        const newUser = {
          email: values.email,
          password: values.password
        }
        await login(newUser)
        .then(() => {
          window.location.href = "/";
        }).catch(() => {
          window.location.href = "/after-register";
        })
      })
      .catch((error) => {
        setIsSubmit(false)
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "The data you entered is invalid",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "Try Again",
        })
      }
      );
  };

  //Custom hook call
  const validate = (event, name, value) => {
    if (!value) {
      setErrors({
        ...errors,
        [name]: name + " is a required field",
      });
    } else {
      delete errors[name];
    }

    const regexUsername = /^[a-zA-Z0-9_]*$/;
    if (name === "username" && !regexUsername.test(values.username)) {
      setErrors({
        ...errors,
        username: "username cannot contain space and special character!",
      });
    } else {
      delete errors[username];
    }

    if (name === "email" && !new RegExp(/^\S+@\S+\.\S+$/).test(values.email)) {
      setErrors({
        ...errors,
        email: "enter a valid email address!",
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

  const handleChange = (event) => {
    event.persist();

    let name = event.target.name;
    let val = event.target.value;
    validate(event, name, val);
    setValues({
      ...values,
      [name]: val,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0 && Object.keys(values).length === 5) {
      regisSubmit(e);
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

  const OAuth = (url, title) => {
    const width = 500;
    const height = 400;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2.5;
    const popup = window.self.open(url, title, `width=${width},height=${height},left=${left},top=${top},popup=true`);
    
    setExternalPopup(popup);
  }

  const googleLogin = () => {
    setIsSubmit(true)
    window.open(`${BASE_URL}/auth/google`,'_blank');
    // OAuth(`${BASE_URL}/auth/google`, `Login with Google`)
  }

  const twitterLogin = async () => {
    setIsSubmit(true);
    window.open(`${BASE_URL}/auth/twitter`,'_blank');
    // OAuth(`${BASE_URL}/auth/twitter`, `Login with Twitter`)
  }

  const facebookLogin = async () => {
    setIsSubmit(true)
    window.open(`${BASE_URL}/auth/facebook`);
    // OAuth(`${BASE_URL}/auth/facebook`, `Login with Facebook`)
  }
  

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('status');
    const token = params.get('token');
    
    if (status && token) {

      localStorage.setItem("tokens", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token?.data?.access_token}`;

      window.history.replaceState({}, document.title, window.location.pathname);
      
      window.location.reload();
    }


    // store session if using popup method
    // if (!externalPopup) {
    //   return;
    // }

    // const checkURL = () => {
    //   const currentUrl = externalPopup?.location?.href;
    //   if (currentUrl) {
    //     const params = new URL(currentUrl).searchParams;
    //     const status = params.get('status');
    //     const token = params.get('token');
    //     if (status && token) {
    //       externalPopup.close();

    //       try {
    //         localStorage.setItem("tokens", token);
    //         axios.defaults.headers.common["Authorization"] = `Bearer ${token?.data?.access_token}`;
    //         window.location.reload();
    //       } catch (error) {
    //         Swal.fire({
    //           title: 'Error Occured',
    //           text: error,
    //           icon: 'error',
    //         });
    //       } finally {
    //         setExternalPopup(null);
    //         clearInterval(timer);
    //       }
    //     }
    //   }
    // }

    // const timer = setInterval(checkURL, 1000);

    // return () => {
    //   clearInterval(timer);
    // };
    
    // const timer = setInterval(() => {
    // if (!externalPopup) {
    //   timer && clearInterval(timer);
    //   return;
    // }
    // externalPopup.focus()

    // const currentUrl = externalPopup?.location?.href

    //  if (!currentUrl) return;

    //  const params = new URL(currentUrl).searchParams;
    //  const status = params.get('status');
    //  const token = params.get('token');
    //  if (status && token) {
    //    externalPopup.close();
    //    console.log(`The popup URL has URL code param = ${token}`);
        
    //    try {
    //      localStorage.setItem("tokens", token);
    //      axios.defaults.headers.common["Authorization"] = `Bearer ${token?.data?.access_token}`;

    //      window.location.reload();
    //    } catch (error) {
    //      Swal.fire({
    //        title: 'Error Occured',
    //        text: error,
    //        icon: 'error'
    //      })
    //    } finally {
    //      setExternalPopup(null)
    //      timer && clearInterval(timer);
    //    }
    //  }

    // }, 100)

  }, [])

  return (
    <div className="modal modal-login fade position-absolute top-50 start-50 translate-middle" id="authModal" tabIndex="-1" aria-labelledby="authModalLabel" aria-hidden="true" modal="show" data-bs-keyboard="false" data-bs-backdrop="static">
      <div className="modal-dialog modal-lg">
        <div className="modal-content p-2">
          <div className="modal-header">
            <img src={logo} alt="Bipi" width="30px" />
            <div className="m-auto">
              <a href="#" className={`me-4 ${mode === "Sign In" && "text-decoration-none text-dark pe-none fw-bold"}`} onClick={() => setMode("Sign In")}>
                Sign in
              </a>
              <a
                href="#"
                className={`${mode === "Sign Up" && "text-decoration-none text-dark pe-none fw-bold"}`}
                onClick={() => {
                  setMode("Sign Up");
                }}
              >
                Sign up
              </a>
            </div>
            <button type="button" className="btn-close ms-0" data-bs-dismiss="modal" onClick={() => setIsSubmit(false)} aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <h6 className="mb-4">{mode === "Sign In" ? "Sign in to your account" : "Create your account"}</h6>
            <form className="row g-3" method="post" autoComplete="none">
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input type="text" autoComplete="none" placeholder="Name" className="form-control" name="name" onChange={handleChange} required />
                <div className="text-danger">{errors.name && errors.name}</div>
              </div>
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input type="text" autoComplete="none" placeholder="Username" className="form-control" name="username" onKeyUp={handleChange} maxLength={20} required ref={username} />
                <div className="text-danger">{errors.username && errors.username}</div>
              </div>
              <div className={`col-sm-12 col-md-6 ${mode === "Sign Up" && "d-none"}`}>
                <input type="email" placeholder="Email" className="form-control" ref={email} />
              </div>
              <div className={`col-sm-12 col-md-6 ${mode === "Sign Up" && "d-none"}`}>
                <input type="password" placeholder="*******" className="form-control" ref={password} />
              </div>
              <div className={`col-sm-12 ${mode !== "Sign Up" && "d-none"}`}>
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
                <div id="passwordHelpBlock" className="form-text">
                  Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji.
                </div>
                <div className="text-danger">{errors.password && errors.password}</div>
              </div>
              <div className={`col-sm-12 col-md-6 ${mode !== "Sign Up" && "d-none"}`}>
                <input type="password" placeholder="Confirm Password" className="form-control" name="password2" onChange={handleChange} required />
                <div className="text-danger">{errors.password2 && errors.password2}</div>
              </div>

              <div className="d-grid gap-2">
                {mode === "Sign Up" ? (
                  <button type="submit" disabled={isSubmit} className="btn btn-primary" onClick={(e) => handleSubmit(e)}>
                    {isSubmit ? `Loading...` : `Sign Up`}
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
                <button type="button" disabled={isSubmit} className="btn btn-outline-dark w-100" onClick={() => facebookLogin()}>
                  {isSubmit ? 'Loading..' :
                  <>
                    <i className="fa-brands fa-facebook"></i>
                    &ensp; <span>Sign with Facebook</span>
                  </>
                  }
                </button>
              </div>
              <div className="col-sm-12 col-md-4">
                <button type="button" disabled={isSubmit} className="btn btn-outline-dark w-100" onClick={() => googleLogin()}>
                  {isSubmit ? 'Loading..' : 
                  <>
                    <i className="fa-brands fa-google"></i>
                    &ensp; <span>Sign with Google</span>
                  </> }
                  
                </button>
              </div>
              <div className="col-sm-12 col-md-4">
                <button className="btn btn-outline-dark w-100" disabled={isSubmit} onClick={() => twitterLogin()}>
                {isSubmit ? 'Loading..' : 
                  <>
                    <i className="fa-brands fa-twitter"></i>
                    &ensp; <span>Sign with Twitter</span>
                  </> }
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
