/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState } from "react";
import { CardArticleHorizontal, FilterArticle } from "../components";
import { Button } from "../components/Button";
import "./style.css";

export function Settings() {
  const [activeCategory, setActiveCategory] = useState("Account");
  const [view, setView] = useState("false");

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1 className="pt-3">Settings</h1>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px black solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {["Account", "Notification"].map((item, index) => (
              <div className={`p-2 ${activeCategory === item && "border-bottom-blue"}`}>
                <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue"}`} style={{ fontSize: "18px" }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="row g-4 justify-content-between">
          <div className="col-sm-12 col-md-7">
            <form>
              <div class="form-group row mb-6 pb-3">
                <label for="inputName3" class="col-sm-3 col-form-label">
                  Name
                </label>
                <div class="col-sm-9 pt-1 ">{view ? <h5>text</h5> : <input type="name" class="form-control" id="inputName3" />}</div>
              </div>
              <div class="form-group row mb-6 pb-3">
                <label for="inputEmail3" class="col-sm-3 col-form-label">
                  Email
                </label>
                <div class="col-sm-9 pt-1">{view ? <h5>text</h5> : <input type="email" class="form-control" id="inputEmail3" />}</div>
              </div>
              <div class="form-group row mb-6 pb-3">
                <label for="inputUsername3" class="col-sm-3 col-form-label">
                  Username
                </label>
                <div class="col-sm-9 pt-1">{view ? <h5>text</h5> : <input type="username" class="form-control" id="inputUsername3" />}</div>
              </div>
              <div class="form-group row mb-6 pb-3">
                <label for="inputOccupation3" class="col-sm-3 col-form-label">
                  Occupation
                </label>
                <div class="col-sm-9 pt-1">{view ? <h5>text</h5> : <input type="Occupation" class="form-control" id="inputOccupation3" />}</div>
              </div>
              <div class="form-group row mb-6 pb-3">
                <label for="date" class="col-sm-3 col-form-label">
                  Date of Birth
                </label>
                <div class="col-sm-9 pt-1">
                  {view ? (
                    <h5>text</h5>
                  ) : (
                    <div class="input-group date" id="datepicker">
                      <input type="text" class="form-control" id="date" />
                      <span class="input-group-append">
                        <span class="input-group-text bg-light d-block">
                          <i class="fa fa-calendar"></i>
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div class="form-group row mb-6 pb-3">
                <label for="Bio" class="col-sm-3 col-form-label">
                  Bio
                </label>
                <div class="col-sm-9 pt-1">{view ? <h5>text</h5> : <textarea class="form-control" id="Bio" rows="3"></textarea>}</div>
              </div>

              <div class="form-group row">
                <div class="col-sm-9 pt-3">
                  {view ? (
                    <Button
                      text="Update"
                      onClick={function () {
                        {
                          setView(false);
                        }
                      }}
                    />
                  ) : (
                    <Button
                      text="Save"
                      onClick={function () {
                        {
                          setView(true);
                        }
                      }}
                    />
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
