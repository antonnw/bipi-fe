/* eslint-disable jsx-a11y/anchor-is-valid */
import { useState, useEffect } from "react";
import { CardArticleHorizontal, FilterArticle } from "../components";
import { Button } from "../components/Button";
import "./style.css";
import axios from "axios";
import { upload } from "@testing-library/user-event/dist/upload";

export function Settings() {
  const [activeCategory, setActiveCategory] = useState("Account");
  const [view, setView] = useState("false");

  const [userProfile, setUserProfile] = useState([]);
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  useEffect(() => {
    async function fetchData() {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      // You can await here
      const response = await axios.get("http://localhost:3000/users/setting/profile?=&=&=").then((response) => setUserProfile(response.data));
      return response;
    }
    fetchData();
  }, [token]);

  const [image, setImage] = useState("https://source.unsplash.com/400x400?people");
  const [saveImage, setSaveImage] = useState();
  const [name, setName] = useState();
  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  const [birthDate, setBirthDate] = useState();
  const [bio, setBio] = useState("");
  const [occupation, setOccupation] = useState("");
  const [imageBase64, setImageBase64] = useState("");
  const [imageName, setImageName] = useState("");
  // console.log(userProfile.data?.traveler?.bio)

  const encodeFileBase64 = (file, imageName) => {
    var reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onload = () => {
        var Base64 = reader.result;
        setImageBase64(Base64);
        setSaveImage({filename: imageName, base64: Base64})
      };
      reader.oneerror = (error) => {
        console.log("error: ", error);
      };
    }
  };

  function handleUploadChange(e) {
    let uploaded = e.target.files[0];
    console.log({ uploaded });
    setImage(URL.createObjectURL(uploaded));
    encodeFileBase64(uploaded, uploaded.name);
    setImageName(uploaded.name)
    var reader = new FileReader();
    if (uploaded) {
      reader.readAsDataURL(uploaded);
      reader.onload = () => {
        var Base64 = reader.result;
        setImageBase64(Base64);
        setSaveImage({filename: uploaded.name, base64: Base64})
      };
      reader.oneerror = (error) => {
        console.log("error: ", error);
      };
    }
  }

  console.log(saveImage);
  // console.log(imageBase64);
  const updateProfile = async (e) => {
    e.preventDefault();
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    if (window.confirm("Are you sure you want to change your profile?")) {
     
        const newProfile = {
          email:email,
          username:username,
          birthDate:birthDate,
          bio:bio,
          occupation:occupation,
          country:occupation,
          province:occupation,
          city:occupation,
          gender:occupation,
          image:saveImage,
          name:name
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
  };

  // const onSubmit = () => {

  //   updateProfile(email,name,username,email,birthDate
  //     ,bio,occupation);
  //   setName("")
  // }

  // notif
  const recom = userProfile.data?.userSetting?.recommendedReading;
  const [recommendedReading, setRecommendedReading] = useState(Boolean);
  const [newPostFromBipiStaff, setNewPostFromBipiStaff] = useState(Boolean);
  const [allowEmailNotification, setAllowEmailNotification] = useState(Boolean);

  const updateNotif = async () => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const updateNotif = await axios
      .patch(`http://localhost:3000/users/settings`, {
        recommendedReading: recommendedReading,
        newPostFromBipiStaff: newPostFromBipiStaff,
        allowEmailNotification: allowEmailNotification,
      })
      .then(() => {
        // window.location.reload();
      })
      .catch((error) => {
        alert(error.response?.data);
        // console.log(recommendedReading +" "+ newPostFromBipiStaff +" "+ allowEmailNotification)
      });
  };
  const recommendedRead = async () => {
    setRecommendedReading(!userProfile.data?.userSetting.recommendedReading);
    setNewPostFromBipiStaff(userProfile.data?.userSetting.newPostFromBipiStaff);
    setAllowEmailNotification(userProfile.data?.userSetting.allowEmailNotification);
    updateNotif();
  };
  const newPostFromBipi = async () => {
    setRecommendedReading(userProfile.data?.userSetting.recommendedReading);
    setNewPostFromBipiStaff(!userProfile.data?.userSetting.newPostFromBipiStaff);
    setAllowEmailNotification(userProfile.data?.userSetting.allowEmailNotification);
    updateNotif();
  };
  const allowEmailNotif = async () => {
    setRecommendedReading(userProfile.data?.userSetting.recommendedReading);
    setNewPostFromBipiStaff(userProfile.data?.userSetting.newPostFromBipiStaff);
    setAllowEmailNotification(!userProfile.data?.userSetting.allowEmailNotification);
    updateNotif();
  };
  console.log(userProfile.data?.traveler?.image)
  return (
    <div className="articles d-flex flex-column" style={{ marginTop: "6.5rem", gap: "4.5rem" }}>
      <div className="container d-flex flex-column gap-5">
        <h1 className="pt-3">Settings</h1>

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
            <div className="col-sm-12 col-md-7">
              <form id="updateProfileForm" onSubmit={updateProfile}>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputName3" className="col-sm-3 col-form-label">
                    Image
                  </label>
                  <div className="col-sm-9 pt-1 ">
                    {view ? (
                      <div className="col-3">
                        <img src={userProfile.data?.traveler?.image ? userProfile.data?.traveler?.image : "https://source.unsplash.com/400x400?people"} style={{ width: "250px",height: "250px", overflow:"hiidden", borderRadius: "50%" }} />
                      </div>
                    ) : (
                      <div className="col-6 ">
                        <img src={image} className="justify-content-center" style={{ width: "250px", borderRadius: "50%", height: "250px" }} />
                        <input onChange={handleUploadChange} accept="image/*" className="form-control mt-3" type="file" id="formFile" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputName3" className="col-sm-3 col-form-label">
                    Name
                  </label>
                  <div className="col-sm-9 pt-1 ">{view ? <h5>{userProfile.data?.traveler?.name}</h5> : <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="form-control" id="inputName3" />}</div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputEmail3" className="col-sm-3 col-form-label">
                    Email
                  </label>
                  <div className="col-sm-9 pt-1">{view ? <h5>{userProfile.data?.email}</h5> : <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" id="inputEmail3" />}</div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputUsername3" className="col-sm-3 col-form-label">
                    Username
                  </label>
                  <div className="col-sm-9 pt-1">{view ? <h5>{userProfile.data?.username}</h5> : <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="form-control" id="inputUsername3" />}</div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputOccupation3" className="col-sm-3 col-form-label">
                    Occupation
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? <h5>{userProfile.data?.traveler?.occupation}</h5> : <input type="text" value={occupation === null ? "" : occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control" id="ooccupation" />}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputOccupation3" className="col-sm-3 col-form-label">
                    Country
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? <h5>{userProfile.data?.traveler?.occupation}</h5> : <input type="text" value={occupation === null ? "" : occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control" id="ooccupation" />}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputOccupation3" className="col-sm-3 col-form-label">
                    Province
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? <h5>{userProfile.data?.traveler?.occupation}</h5> : <input type="text" value={occupation === null ? "" : occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control" id="ooccupation" />}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputOccupation3" className="col-sm-3 col-form-label">
                    city
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? <h5>{userProfile.data?.traveler?.occupation}</h5> : <input type="text" value={occupation === null ? "" : occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control" id="ooccupation" />}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="inputOccupation3" className="col-sm-3 col-form-label">
                    Gender
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? <h5>{userProfile.data?.traveler?.occupation}</h5> : <input type="text" value={occupation === null ? "" : occupation} onChange={(e) => setOccupation(e.target.value)} className="form-control" id="ooccupation" />}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="date" className="col-sm-3 col-form-label">
                    Date of Birth
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? (
                      <h5>{userProfile.data?.traveler?.birthDate}</h5>
                    ) : (
                      <div className="input-group date" id="datepicker">
                        <input type="date" value={birthDate === null ? "" : birthDate} onChange={(e) => setBirthDate(e.target.value)} className="form-control" id="date" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="form-group row mb-6 pb-3">
                  <label htmlFor="Bio" className="col-sm-3 col-form-label">
                    Bio
                  </label>
                  <div className="col-sm-9 pt-1">
                    {view ? <h5>{userProfile.data?.traveler?.bio}</h5> : <textarea value={bio === null ? "I am traveler" : bio} onChange={(e) => setBio(e.target.value)} className="form-control" id="Bio" rows="3"></textarea>}
                  </div>
                </div>

                <div className="form-group row">
                  <div className="col-sm-9 pt-3">
                    {view ? (
                      <Button
                        text="Update"
                        onClick={function () {
                          {
                            setView(false);
                            setName(userProfile.data?.traveler?.name);
                            setEmail(userProfile.data?.email);
                            setUsername(userProfile.data?.username);
                            setOccupation(userProfile.data?.traveler?.occupation);
                            setBirthDate(userProfile.data?.traveler?.birthDate);
                            setBio(userProfile.data?.traveler?.bio);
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
                            }
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </form>
            </div>
          ) : (
            <div className="col-sm-12 col-md-7">
              <form onSubmit={updateProfile}>
                <div className="form-check form-switch pb-3">
                  <input className="form-check-input" type="checkbox" role="switch" id="flexSwitchCheckDefault" defaultChecked={userProfile.data?.userSetting.recommendedReading} onChange={() => recommendedRead()} />
                  <h5 className="form-check-label" htmlFor="flexSwitchCheckDefault">
                    Recommended reading
                  </h5>
                  <p>Featured stories , columns, and collections that we think you’ll enjoy based on your reading history</p>
                </div>
                <div className="form-check form-switch pb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="flexSwitchCheckDefault"
                    defaultChecked={userProfile.data?.userSetting.newPostFromBipiStaff}
                    onChange={() => {
                      newPostFromBipi();
                    }}
                  />
                  <h5 className="form-check-label" htmlFor="flexSwitchCheckDefault">
                    New Posts from Bipi Staff Writer
                  </h5>
                </div>
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    role="switch"
                    id="flexSwitchCheckDefault"
                    defaultChecked={userProfile.data?.userSetting.allowEmailNotification}
                    onChange={() => {
                      allowEmailNotif();
                    }}
                  />
                  <h5 className="form-check-label" htmlFor="flexSwitchCheckDefault">
                    Allow email notification
                  </h5>
                  <p>You’ll still receive administrative emails even if this setting is of</p>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
