/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { CropImageProfile } from "../components";
import { Button } from "../components/Button";
import "./style.css";
import axios from "axios";
import { upload } from "@testing-library/user-event/dist/upload";
import defaultImageUser from "../assets/images/defaultUser.svg";
import styled from "styled-components";
import { Modal } from "bootstrap";
import * as articlesData from "../data/articles";
import moment from "moment";
import Swal from "sweetalert2";

const ImageProfile = styled.label`
  width: 250px;
  height: 250px;
  position: relative;

  > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }
  > .image-upload {
    position: absolute;
    top: 190px;
    boder-radius: 50%;
    left: 180px;

    > input {
      display: none;
    }
  }
`;

const Dropdown = styled.label`
  .dropbtn {
    background-color: white;
    color: black;
    box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
    font-size: 18px;
    border: none;
    cursor: pointer;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    line-height: 50px;
  }

  position: relative;
  display: inline-block;

  .dropdown-content {
    display: none;
    position: absolute;
    background-color: #f9f9f9;
    min-width: 100px;
    box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
    z-index: 1;
    border-radius: 8px;
  }

  .dropdown-content ul {
    list-style-type: none;
    text-decoration: none;
  }

  .dropdown-content li {
    color: black;
    padding: 5px 0px;
    margin-left: -40px;
    text-decoration: none;
    display: block;
  }

  .dropdown-content li:hover {
    background-color: #eaeaea;
    padding-left: 5px;
  }

  :hover .dropdown-content {
    display: block;
  }

  :hover .dropbtn {
    background-color: black;
    color: white;
  }
`;

const FontStyle = styled.div`
  @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@500&family=Kanit&family=Press+Start+2P&display=swap");
  .row {
    margin-bottom: 1em;
  }
  label {
    font-size: 14px;
    margin-top: 7px;
  }
  .text {
    font-size: 16px;
    line-height: 24px;
  }
  input {
    margin-bottom: 0.2em;
  }

  @media only screen and (max-width: 600px) {
    label {
      margin-bottom: 0.3em;
    }
  }

  /* Small devices (portrait tablets and large phones, 600px and up) */
  @media only screen and (min-width: 768px) {
  }

  /* Large devices (laptops/desktops, 992px and up) */
  @media only screen and (min-width: 992px) {
  }

  /* Extra large devices (large laptops and desktops, 1200px and up) */
  @media only screen and (min-width: 1200px) {
  }
`;
const Suggestions = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid #d4d4d4;
  background-color: #f7f7f7;
  border-radius: 0 0 10px 10px;
  height: 200px;
  overflow: scroll;

  > li {
    list-style: none;
    cursor: pointer;
    padding: 10px;
    font-size: 12px;
  }
  li:hover {
    background-color: #d4d4d4;
  }

  @media (max-width: 928px) {
  }
`;

export function Settings() {
  const [activeCategory, setActiveCategory] = useState("Account");
  const [view, setView] = useState("false");

  const [userProfile, setUserProfile] = useState([]);
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/setting/profile?=&=&=").then((response) => {
        setUserProfile(response.data);
        setBirthDate(moment(response.data.data.traveler.birthDate).format("YYYY-MM-DD"));
        setReviewImage(response.data?.data?.traveler?.image);
      });
      return response;
    }
    fetchData();
  }, [token]);

  const [countries, setCountries] = useState([]);
  const [selectCountryId, setSelectCountryId] = useState("");
  useEffect(() => {
    const getCountries = async () => {
      const queryParam = "?limit=254";
      const res = await articlesData.getCountries(queryParam);

      if (res.code !== 200) {
      }
      setCountries(() => res.data);
    };

    getCountries();
  }, []);

  const [cities, setCities] = useState([]);
  useEffect(() => {
    const getCities = async () => {
      const queryParam = "?limit=100000";
      const res = await articlesData.getCities(queryParam);

      if (res.code !== 200) {
      }
      setCities(() => res.data);
    };

    getCities();
  }, []);

  const [reviewImage, setReviewImage] = useState();
  const [saveImage, setSaveImage] = useState();
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [gender, setGender] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [bio, setBio] = useState("");
  const [occupation, setOccupation] = useState("");
  const [imageBase64, setImageBase64] = useState("");
  const [imageName, setImageName] = useState("");
  const [imageEdit, setImageEdit] = useState();

  // console.log(userProfile.data?.traveler?.bio)

  const encodeFileBase64 = (file, imageName) => {
    var reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onload = () => {
        var Base64 = reader.result;
        setImageBase64(Base64);
        setSaveImage({ base64: Base64, filename: imageName });
      };
      reader.oneerror = (error) => {
        console.log("error: ", error);
      };
    }
  };

  function handleUploadChange(e) {
    let uploaded = e.target.files[0];
    console.log({ uploaded });
    setReviewImage(URL.createObjectURL(uploaded));
    setImageName(uploaded.name);
    encodeFileBase64(uploaded, uploaded.name);
    var reader = new FileReader();
    if (uploaded) {
      let myModal = Modal.getOrCreateInstance("#exampleModal");
      myModal.show();
      reader.readAsDataURL(uploaded);
      reader.onload = () => {
        var Base64 = reader.result;
        setImageBase64(Base64);
        setSaveImage({ filename: uploaded.name, base64: Base64 });
      };
      reader.oneerror = (error) => {
        console.log("error: ", error);
      };
    }
  }

  function removeImage(e) {
    setReviewImage("");
    setSaveImage();
  }

  // console.log(saveImage);
  // console.log(imageBase64);
  const updateProfile = async (e) => {
    e.preventDefault();
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    Swal.fire({
      title: "Are you sure?",
      text: "You want to change your profile?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const newProfile = {
          email: email,
          username: username,
          birthDate: birthDate,
          bio: bio,
          occupation: occupation,
          countryId: country,
          cityId: city,
          gender: gender,
          image: saveImage,
          name: name,
        };
        axios({
          method: "patch",
          url: "http://localhost:3000/users/setting/profile",
          data: newProfile,
        })
          .then(() => {
            window.location.reload();
            // console.log(Object.fromEntries(formData));
          })
          .catch((error) => {
            // console.log(saveImage + " " + name + " " + username + " " + email + " " + birthDate + " " + bio + " " + occupation);
            console.log(newProfile);
            console.log(error.response?.data);
          });
      }
    });
  };

  const updateNotif = async (recommendedReading, newPostFromBipiStaff, allowEmailNotification) => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const updateNotif = await axios
      .patch(`http://localhost:3000/users/settings`, {
        recommendedReading: recommendedReading,
        newPostFromBipiStaff: newPostFromBipiStaff,
        allowEmailNotification: allowEmailNotification,
      })
      .then(() => {
        window.location.reload();
        console.log(recommendedReading, newPostFromBipiStaff, allowEmailNotification);
      })
      .catch((error) => {
        // alert("Are you sure ?");
        // console.log(recommendedReading +" "+ newPostFromBipiStaff +" "+ allowEmailNotification)
      });
  };

  async function URLtoFile(url) {
    const res = await fetch(url);
    const blob = await res.blob();
    // Gets URL data and read to blob

    const mime = blob.type;
    const ext = mime.slice(mime.lastIndexOf("/") + 1, mime.length);
    // Gets blob MIME type (e.g. image/png) and extracts extension

    const file = new File([blob], `filename.${ext}`, {
      type: mime,
    });
    // Creates new File object using blob data, extension and MIME type
    if (reviewImage === undefined) {
      setReviewImage(URL.createObjectURL(file));
    }
  }
  if (reviewImage === undefined && imageEdit !== undefined) {
    URLtoFile(imageEdit);
  }

  const [suggestionsCountriesValue, setSuggestionsCountriesValue] = useState("");
  const [suggestionsCitiesValue, setSuggestionsCitiesValue] = useState("");
  const [showSuggestionsCountries, setShowSuggestionsCountries] = useState(false);
  const [showSuggestionsCity, setShowSuggestionsCities] = useState(false);
  const suggestionsCountry = countries.filter((countries) => countries?.name?.toLowerCase().includes(suggestionsCountriesValue?.toLowerCase()));
  const suggestionsCity = cities.filter((cities) => cities.countryId === selectCountryId && cities.name.toLowerCase().includes(suggestionsCitiesValue.toLowerCase()));
  const handleSuggestionCountry = (suggestion) => {
    setSuggestionsCountriesValue(suggestion.name);
    setCountry(suggestion.id);
    setSelectCountryId(suggestion.id);
    setShowSuggestionsCountries(false);
    setSuggestionsCitiesValue("");
    setCity("");
  };
  const handleSuggestionCity = (suggestion) => {
    setSuggestionsCitiesValue(suggestion.name);
    setCity(suggestion.id);
    setShowSuggestionsCities(false);
    console.log(suggestion);
  };

  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1 className="pt-3">Settings</h1>
        <h1 className="d-none">Edit Profile</h1>
        <h1 className="d-none">Edit Notification</h1>

        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 " style={{ borderBottom: "1px grey solid" }}>
          <div className="d-flex flex-wrap gap-4">
            {["Account", "Notification"].map((item, index) => (
              <div key={item} className={`p-2 ${activeCategory === item && "border-bottom-blue"}`}>
                <a href="#" onClick={() => setActiveCategory(item)} className={`text-black text-decoration-none ${activeCategory === item && "text-blue"}`} style={{ fontSize: "18px", color: "black" }}>
                  {item}
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="row g-4 justify-content-between">
          {activeCategory !== "Notification" ? (
            <form className="col-sm-12 col-lg-7" method="post" onSubmit={updateProfile}>
              <div className="form-group row mb-6 pb-3">
                <div className="col-sm-12 col-md-3 text-center pt-1 mb-4">
                  {view ? (
                    <ImageProfile>
                      <img src={userProfile.data?.traveler?.image ? userProfile.data?.traveler?.image : defaultImageUser} />
                    </ImageProfile>
                  ) : (
                    <>
                      {reviewImage !== "" ? (
                        <ImageProfile>
                          <img src={reviewImage} className="justify-content-center" />
                          <div className="image-upload">
                            <div className="icon-upload dropdown">
                              <Dropdown className="dropdown" style={{ float: "left" }}>
                                <div className="dropbtn">
                                  <i className="fa fa-solid fa-camera"></i>
                                </div>
                                <ul className="dropdown-content" style={{ textDecoration: "none" }}>
                                  <li className="position-relative" href="#">
                                    <input onChange={handleUploadChange} accept="image/*" className="form-control mt-3 position-absolute" type="file" id="formFile" style={{ opacity: "0%", top: "0px", height: "20px" }} />
                                    <p>Upload</p> 
                                  </li>
                                  {/* <li  data-bs-toggle="modal" data-bs-target="#exampleModal">
                                    Crop
                                  </li>
                                  <li onClick={removeImage}>
                                    Remove
                                  </li> */}
                                </ul>
                              </Dropdown>
                            </div>
                          </div>
                        </ImageProfile>
                      ) : (
                        <ImageProfile>
                          <img src={defaultImageUser} className="justify-content-center" />
                          <div className="image-upload">
                            <div className="icon-upload dropdown">
                              {reviewImage === "" && (
                                <Dropdown className="" style={{ float: "left" }}>
                                  <button className="dropbtn">
                                    <i className="fa fa-solid fa-camera">
                                      <input onChange={handleUploadChange} accept="image/*" className="form-control mt-3 position-absolute" type="file" id="formFile" style={{ opacity: "0%", top: "-10px", left: "0px", height: "40px" }} />
                                    </i>
                                  </button>
                                </Dropdown>
                              )}
                            </div>
                          </div>
                        </ImageProfile>
                      )}
                    </>
                  )}
                </div>
              </div>
              <FontStyle>
                <div className="row ">
                  <label htmlFor="inputName3" className="col-sm-3">
                    Name
                  </label>
                  <div className="col-sm-8 ">
                    <input type="text" value={name ? name : userProfile.data?.traveler?.name} onChange={(e) => setName(e.target.value)} className="form-control" id="inputName3" readOnly={view} />
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="inputEmail3" className="col-sm-3">
                    Email
                  </label>
                  <div className="col-sm-8">
                    <input required type="text" value={email ? email : userProfile.data?.email} onChange={(e) => setEmail(e.target.value)} className="form-control" id="inputEmail3" readOnly={view} />
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="inputUsername3" className="col-sm-3">
                    Username
                  </label>
                  <div className="col-sm-8">
                    <input required type="text" value={username ? username : userProfile.data?.username} onChange={(e) => setUsername(e.target.value)} className="form-control" id="inputUsername3" readOnly={view} />
                  </div>
                </div>
                <div className="row">
                  <label htmlFor="inputOccupation3" className="col-sm-3">
                    Occupation
                  </label>
                  <div className="col-sm-8">
                    <input required type="text" value={occupation ? occupation : userProfile.data?.traveler?.occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control" id="ooccupation" readOnly={view} />
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="inputOccupation3" className="col-sm-3">
                    Country
                  </label>
                  <div className="col-sm-8">
                    <input
                      required
                      className="form-control"
                      value={suggestionsCountriesValue ? suggestionsCountriesValue : userProfile.data?.traveler?.country?.name}
                      onFocus={() => setShowSuggestionsCountries(true)}
                      onChange={(e) => setSuggestionsCountriesValue(e.target.value)}
                      readOnly={view}
                    />
                    {showSuggestionsCountries && (
                      <Suggestions className="suggestions">
                        {suggestionsCountry.length
                          ? suggestionsCountry.map((countries, index) => (
                              <li key={countries.id} onClick={() => handleSuggestionCountry(countries)}>
                                {countries.name}
                              </li>
                            ))
                          : "LOADING"}
                      </Suggestions>
                    )}
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="inputOccupation3" className="col-sm-3">
                    City
                  </label>
                  <div className="col-sm-8">
                    <input
                      required
                      className="form-control"
                      value={suggestionsCitiesValue ? suggestionsCitiesValue : userProfile.data?.traveler?.city?.name}
                      onFocus={() => setShowSuggestionsCities(true)}
                      onChange={(e) => setSuggestionsCitiesValue(e.target.value)}
                      readOnly={view}
                    />
                    {showSuggestionsCity && (
                      <Suggestions className="suggestions">
                        {suggestionsCity.length
                          ? suggestionsCity.map((cities, index) => (
                              <li key={cities.id} onClick={() => handleSuggestionCity(cities)}>
                                {cities.name}
                              </li>
                            ))
                          : "LOADING"}
                      </Suggestions>
                    )}
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="inputOccupation3" className="col-sm-3">
                    Gender
                  </label>
                  <div className="col-sm-8">
                    <select
                      disabled={view}
                      value={gender ? gender : userProfile.data?.traveler?.gender}
                      className="form-select w-100 p-2"
                      onChange={function (event) {
                        setGender(event.target.value);
                      }}
                      required
                    >
                      <option value=""></option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                    </select>
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="date" className="col-sm-3">
                    Date of Birth
                  </label>
                  <div className="col-sm-8">
                    <div className="input-group date" id="datepicker">
                      <input required type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} className="form-control" id="date" readOnly={view} />
                    </div>
                  </div>
                </div>
                <div className="row ">
                  <label htmlFor="Bio" className="col-sm-3">
                    Bio
                  </label>
                  <div className="col-sm-8">
                    <textarea required maxLength="200" value={bio ? bio : userProfile.data?.traveler?.bio} onChange={(e) => setBio(e.target.value)} className="form-control" id="Bio" rows="3" readOnly={view}></textarea>
                  </div>
                </div>
              </FontStyle>

              <div className="row">
                <div className="col-sm-11 pt-2 pe-1 text-end">
                  {view ? (
                    <Button
                      text="Update"
                      onClick={function () {
                        {
                          setView(false);
                          setName(userProfile.data?.traveler?.name);
                          setEmail(userProfile.data?.email);
                          setUsername(userProfile.data?.username);
                          setCountry(userProfile.data?.traveler?.country?.id);
                          setCity(userProfile.data?.traveler?.city?.id);
                          setGender(userProfile.data?.traveler?.gender);
                          setOccupation(userProfile.data?.traveler?.occupation);
                          setBirthDate(birthDate);
                          setBio(userProfile.data?.traveler?.bio);
                          setSelectCountryId(userProfile.data?.traveler?.country?.id);
                          setReviewImage(userProfile.data?.traveler?.image);
                        }
                      }}
                    />
                  ) : (
                    <div>
                      <Button text="Save" colorBg="black" colorText="white" type="submit" />
                      <Button
                        text="Cancel"
                        onClick={function () {
                          {
                            setView(true);
                            setName();
                            setShowSuggestionsCountries(false);
                            setShowSuggestionsCities(false);
                            setCountry();
                            setCity();
                            setSuggestionsCitiesValue("");
                            setSuggestionsCountriesValue("");
                          }
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </form>
          ) : (
            <FontStyle className="col-sm-12 col-md-7">
              <form onSubmit={updateProfile}>
                <div className="form-check form-switch pb-3">
                  <input
                    className="form-check-input text"
                    type="checkbox"
                    role="switch"
                    id="flexSwitchCheckDefault"
                    defaultChecked={userProfile.data?.userSetting.recommendedReading}
                    onChange={() => updateNotif(!userProfile.data?.userSetting.recommendedReading, userProfile.data?.userSetting.newPostFromBipiStaff, userProfile.data?.userSetting.allowEmailNotification)}
                  />
                  <h5 className="form-check-label text" htmlFor="flexSwitchCheckDefault">
                    Recommended reading
                  </h5>
                  <label>Featured stories , columns, and collections that we think you’ll enjoy based on your reading history</label>
                </div>
                <div className="form-check form-switch pb-3">
                  <input
                    className="form-check-input text"
                    type="checkbox"
                    role="switch"
                    id="flexSwitchCheckDefault"
                    defaultChecked={userProfile.data?.userSetting.newPostFromBipiStaff}
                    onChange={() => {
                      updateNotif(userProfile.data?.userSetting.recommendedReading, !userProfile.data?.userSetting.newPostFromBipiStaff, userProfile.data?.userSetting.allowEmailNotification);
                    }}
                  />
                  <h5 className="form-check-label text" htmlFor="flexSwitchCheckDefault">
                    New Posts from Bipi Staff Writer
                  </h5>
                </div>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input text"
                    type="checkbox"
                    role="switch"
                    id="flexSwitchCheckDefault"
                    defaultChecked={userProfile.data?.userSetting.allowEmailNotification}
                    onChange={() => {
                      updateNotif(userProfile.data?.userSetting.recommendedReading, userProfile.data?.userSetting.newPostFromBipiStaff, !userProfile.data?.userSetting.allowEmailNotification);
                    }}
                  />
                  <h5 className="form-check-label text" htmlFor="flexSwitchCheckDefault">
                    Allow email notification
                  </h5>
                  <label>You’ll still receive administrative emails even if this setting is of</label>
                </div>
              </form>
            </FontStyle>
          )}
        </div>
      </div>
      <CropImageProfile handleUploadChange={handleUploadChange} setReviewImage={setReviewImage} reviewImage={reviewImage} imageEdit={reviewImage} />
    </div>
  );
}
