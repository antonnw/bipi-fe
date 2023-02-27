import { useState, useEffect } from "react";
import styled from "styled-components";
import { SubArticleForm, UploadImageModal, CropImage } from "../components";
import * as articlesData from "../data/articles";
import base64 from "react-native-base64";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import { Country, State, City } from "country-state-city";
import "./../pages/style.css";

const NameLabel = styled.label`
  font-size: 1.3em;
  padding-bottom: 0.7rem;

  @media (max-width: 768px) {
    font-size: 1em;
  }
`;
const LabelFeatured = styled.label`
  width: 100%;
  height: 22vmax;
  border: 1px dashed grey;
  font-size: 1rem;
  overflow: hidden;
  color: white;
  font-size: 0.7rem;
  background-color: #aaaaaa;

  &:hover {
    color: black;
  }
  @media (min-width: 768px) {
    font-size: 1rem;
  }
`;
const Button = styled.button`
  background: transparent;
  border-radius: 4px;
  border: 2px solid gray;
  ${"" /* color: palevioletred; */}
  margin: 0 0.5em;
  padding: 0.25em 0.75em;
  font-size: 0.9rem;

  &:hover {
    background-color: black;
    color: white;
  }

  @media (max-width: 768px) {
    font-size: 0.5rem;
  }
`;

const ButtonImage = styled.label`
  width: 12vmax;
  height: 12vmax;
  border: 1px dashed grey;
  text-align: center;
  padding-top: 4vmax;
  line-height: 2em;
  font-size: 0.8rem;

  @media (max-width: 928px) {
    font-size: 0.5rem;
    padding-top: 3vmax;
  }
`;

const Tag = styled.div`
  padding: 0.5vmax 1vmax;
  color: black;
  border: 1px solid black;
  border-radius: 7px;
  margin: 0.7vmax;

  @media (max-width: 928px) {
  }
`;

export function PostForm({ mode, idArticle, articleEdit }) {
  // sub article
  const [isSubArticle, setIsSubArticle] = useState();
  // const [newSubArticle, setNewSubArticle] = useState();
  const [titleSubArticle, setTitleSubArticle] = useState("");
  const [slugSubArticle, setSlugSubArticle] = useState("");
  const [subArticleImage, setSubArticleImage] = useState();
  const [contentSubArticle, setContentSubArticle] = useState("");
  const [listSubArticle, setListSubArticle] = useState([]);
  const [typeSubArticle, setTypeSubArticle] = useState("");
  const [slugEdit, setSlugEdit] = useState();

  function addSubArticle() {
    setListSubArticle([
      ...listSubArticle,
      {
        title: titleSubArticle,
        slug: slugSubArticle,
        description: contentSubArticle,
        image: subArticleImage,

        // id: Date.now(),
        // newSubArticle: newSubArticle,
      },
    ]);
    setTitleSubArticle("");
    setSlugSubArticle("");
    setContentSubArticle("");
    setSubArticleImage();
    setTypeSubArticle("");
    setSubArticleImagePreview();
  }

  function saveSubArticle(slugArticle) {
    const updateSubArticle = {
      title: titleSubArticle,
      slug: slugSubArticle,
      description: contentSubArticle,
      image: subArticleImage,
    };

    const editIndex = listSubArticle.findIndex(function (list) {
      return list.slug === slugArticle;
    });
    const updateSubArticles = [...listSubArticle];
    updateSubArticles[editIndex] = updateSubArticle;
    setListSubArticle(updateSubArticles);
    setTitleSubArticle("");
    setSlugSubArticle("");
    setContentSubArticle("");
    setSubArticleImage();
    setSlugEdit();
  }
  // console.log(subArticleImage)

  function removeSubArticle(subArticleSlug) {
    const filtered = listSubArticle.filter((subArticle) => subArticle.slug !== subArticleSlug);
    setListSubArticle(filtered);
  }

  // -----------

  // article gallery
  const [isArticleGallery, setIsArticleGallery] = useState();
  const [imageGalleryPreview, setImageGalleryPreview] = useState();
  const [listImageGallery, setListImageGallery] = useState([]);
  const [newImageGallery, setNewImageGallery] = useState([]);

  function addImageGallery(imageGallery) {
    setImageGalleryPreview("");
  }

  function removeImageGallery(imageGallerySlug) {
    const filtered = listImageGallery.filter((imageGallery) => imageGallery.base64 !== imageGallerySlug);
    setListImageGallery(filtered);
  }

  // -------------

  // Location
  const [isLocation, setIsLocation] = useState();

  // country
  const [selectCountryId, setSelectCountryId] = useState();
  const [selectProvinceId, setSelectProvinceId] = useState();
  const [selectCity, setSelectCity] = useState();
  const [selectCategory, setSelectCategory] = useState();
  const [countryCode, setCountryCode] = useState();
  const [stateCode, setStateCode] = useState();
  const [countries, setCountries] = useState([]);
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
  const [provinces, setProvinces] = useState([]);
  useEffect(() => {
    const getProvinces = async () => {
      const queryParam = "?limit=4994";
      const res = await articlesData.getProvinces(queryParam);

      if (res.code !== 200) {
      }
      setProvinces(() => res.data);
    };

    getProvinces();
  }, [countryCode]);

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

  const [categories, setCategories] = useState([]);
  useEffect(() => {
    const getCategories = async () => {
      const queryParam = "?limit=7";
      const res = await articlesData.getCategories(queryParam);

      if (res.code !== 200) {
      }
      setCategories(() => res.data);
    };

    getCategories();
  }, []);

  // label
  const [listLabel, setListLabel] = useState([]);

  function addLabel(e) {
    if (e.target.value !== "") {
      if (e.key === "Enter") {
        setListLabel([...listLabel, e.target.value]);
        e.target.value = "";
      }
    }
  }

  function removeLabel(labelName) {
    const filtered = listLabel.filter((label) => label !== labelName);
    setListLabel(filtered);
  }

  // edit

  // console.log(selectCountryId)
  // console.log(encodeFileBase64(listImageGallery[0]));

  const [selectCountry, setSelectCountry] = useState();
  const [selectProvince, setSelectProvince] = useState();
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [modeUpload, setModeUpload] = useState();
  const [featuredPreview, setFeaturedPreview] = useState();
  const [imageFeatured, setImageFeatured] = useState();
  const [placeName, setPlaceName] = useState("");
  const [placeAddress, setPlaceAddress] = useState("");
  const [placeLatitude, setPlaceLatitude] = useState("");
  const [placeLongitude, setPlaceLongitude] = useState("");
  const [subArticleImagePreview, setSubArticleImagePreview] = useState();
  const [modeUploadImage, setModeUploadImage] = useState(true);
  const [imagePopUp, setImagePopUp] = useState();
  const [imageCaption, setImageCaption] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  console.log(selectCountry + selectProvince);
  const token = JSON.parse(localStorage.getItem("tokens")).data.access_token;
  const addArticle = async () => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const newArticle = {
      countryId: selectCountryId,
      cityId: selectCity,
      provinceId: selectProvinceId,
      category: selectCategory,
      tags: listLabel,
      title: title,
      slug: slug,
      content: content,
      image: imageFeatured,
      hasMap: isLocation ? isLocation : false,
      placeName: placeName,
      placeAddress: placeAddress,
      placeLatitude: placeLatitude,
      placeLongitude: placeLongitude,
      publishStatus: 3,
      subArticles: listSubArticle,
      gallery: listImageGallery,
    };
    axios({
      method: "post",
      url: "http://localhost:3000/articles",
      data: newArticle,
    })
      .then((newArticle) => {
        // window.location.reload();
        window.location.href = "/user-posts";

        // navigate("/user-posts");
      })
      .catch((error) => {
        console.log(error.response?.data);
        setError(error.response?.data.message);
        console.log(newArticle);
      });
  };
  console.log(error[17]);

  // edit
  if (title === undefined && mode === "edit") {
    setTitle(articleEdit?.title);
  }
  // if (mode === "edit") {
  //     setSelectCountry(articleEdit?.country?.name)
  //     setSelectCity(articleEdit?.city.name)
  //     setSelectCategory(articleEdit.name)
  //     // setListLabel([articleEdit.tags])
  //     setTitle(articleEdit.title)
  //     setSlug(articleEdit.slug)
  //     // setContent(articleEdit.content)
  //     // setImageFeatured(articleEdit.image)
  //     // setIsLocation()
  //     setPlaceName(articleEdit.placeName)
  //     setPlaceAddress(articleEdit.placeAddress)
  //     setPlaceLatitude(articleEdit.placeLatitude)
  //     setPlaceLongitude(articleEdit.placeLongitude)
  //     // setListSubArticle(articleEdit.subArticles)
  //     // setListImageGallery(articleEdit.ArticleGallery)
  // }

  const updateArticle = async () => {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const newArticle = {
      countryId: selectCountryId ? selectCountryId : articleEdit?.country.name,
      cityId: selectCity ? selectCity : articleEdit?.city.name,
      provinceId: selectProvinceId ? selectProvinceId : articleEdit.province.name,
      category: selectCategory ? selectCategory : articleEdit?.category.name,
      tags: listLabel,
      title: title ? title : articleEdit?.title,
      slug: slug ? slug : articleEdit?.slug,
      content: content ? content : articleEdit?.content,
      image: imageFeatured,
      hasMap: isLocation,
      placeName: placeName,
      placeAddress: placeAddress,
      placeLatitude: placeLatitude,
      placeLongitude: placeLongitude,
      publishStatus: 3,
      subArticles: listSubArticle,
      gallery: listImageGallery,
    };
    axios({
      method: "patch",
      url: "http://localhost:3000/articles/" + idArticle,
      data: newArticle,
    })
      .then((newArticle) => {
        window.location.reload();
        alert("success");
      })
      .catch((error) => {
        console.log(error.response?.data);
        console.log(newArticle);
      });
  };

  // edit
  if (selectCountryId === undefined && mode === "edit") {
    setTimeout(() => {
      setSelectCountryId(articleEdit?.country?.id);
    }, 1000);
  }
  if (selectProvinceId === undefined && mode === "edit") {
    setTimeout(() => {
      setSelectProvinceId(articleEdit?.province?.id);
    }, 1000);
  }
  if (mode === "edit" && listLabel.length === 0) {
    articleEdit?.tags.map(
      (tag) => listLabel.push(tag.name)
      // setListLabel([... listLabel, tag.name])
    );
  }
  if (mode === "edit" && isLocation === undefined) {
    setTimeout(() => {
      setIsLocation(articleEdit?.hasMap);
    }, 1000);
  }
  if (mode === "edit" && isSubArticle === undefined && articleEdit?.subArticles.length === 0 && listSubArticle.length === 0) {
    setTimeout(() => {
      setIsSubArticle(true);
    }, 1000);
  }
  if (mode === "edit" && isSubArticle === undefined && articleEdit?.subArticles.length !== 0 && listSubArticle.length !== 0) {
    setTimeout(() => {
      setIsSubArticle(false);
    }, 1000);
  }
  const encodeFileBase64 = (file) => {
    var reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onload = () => {
        var Base64 = reader.result;
        // return Base64;
        console.log(Base64);
      };
      reader.oneerror = (error) => {
        console.log("error: ", error);
      };
    }
  };

  //   const [blobUrl, setBlobUrl] = useState("")

  const getBlobFromUrl = (myImageUrl) => {
    return new Promise((resolve, reject) => {
      let request = new XMLHttpRequest();
      request.open("GET", myImageUrl, true);
      request.responseType = "blob";
      request.onload = () => {
        resolve(request.response);
      };
      request.onerror = reject;
      request.send();
    });
  };

  const getDataFromBlob = (myBlob) => {
    return new Promise((resolve, reject) => {
      let reader = new FileReader();
      reader.onload = () => {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(myBlob);
    });
  };

  const convertUrlToImageData = async (subArticle) => {
    try {
      const url = subArticle.image;
      let blob = await getBlobFromUrl(url);
      let imageData = await getDataFromBlob(blob);
      const filename = subArticle.image.substring(subArticle.image.lastIndexOf("/") + 1);
      listSubArticle.push({
        title: subArticle.title,
        slug: subArticle.slug,
        description: subArticle.content,
        image: {
          filename: filename,
          base64: imageData,
          imageCaption: subArticle.imageCaption,
        },
      });
    } catch (err) {
      return null;
    }
  };

  if (mode === "edit" && listSubArticle.length === 0) {
    articleEdit?.subArticles.map((subArticle, index) => {
      convertUrlToImageData(subArticle);
    });
  }
  const [imageBase64, setImageBase64] = useState("");
  const [imageName, setImageName] = useState("");
  const [imagePreview, setImagePreview] = useState();
  const [indexGallery, setIndexGallery] = useState();

  // Gallery

  const convertUrlToGallery = async (gallery) => {
    try {
      const url = gallery.image;
      let blob = await getBlobFromUrl(url);
      let imageData = await getDataFromBlob(blob);
      const filename = gallery.image.substring(gallery.image.lastIndexOf("/") + 1);
      listImageGallery.push({
        filename: filename,
        base64: imageData,
        imageCaption: gallery.imageCaption,
      });
      setIsArticleGallery(true);
    } catch (err) {
      return null;
    }
  };

  if (mode === "edit" && listImageGallery.length === 0) {
    articleEdit?.articleGallery.map((gallery, index) => {
      convertUrlToGallery(gallery);
    });
  }

  // Gallery

  const convertUrlToFeatured = async (image, imageCaption) => {
    try {
      const url = image;
      let blob = await getBlobFromUrl(url);
      let imageData = await getDataFromBlob(blob);
      const filename = image.substring(image.lastIndexOf("/") + 1);
      setImageFeatured({
        filename: filename,
        base64: imageData,
        imageCaption: imageCaption,
      });
    } catch (err) {
      return null;
    }
  };

  if (mode === "edit" && imageFeatured === undefined) {
    convertUrlToFeatured(articleEdit?.image, articleEdit?.imageCaption);
  }

  // console.log(imageFeatured)
  // console.log(articleEdit);

  return (
    <form>
      <div className="mt-5 pt-5 justify-content-between d-flex">
        <div>
          <h1>{mode === "add" && "New Post"}</h1>
          <h1>{mode === "edit" && "Edit Post"}</h1>
        </div>

        <div>
          {mode === "add" && (
            <>
              <button type="button" className="rounded mb-2 me-3 btn btn-outline-dark btn-lg">
                Save
              </button>
              <button type="button" className="rounded mb-2 btn btn-outline-success btn-lg" onClick={() => addArticle()}>
                Published
              </button>
            </>
          )}
          {mode === "edit" && (
            <button type="button" className="rounded mb-2 btn btn-outline-success btn-lg" onClick={() => updateArticle()}>
              Save & Published
            </button>
          )}
        </div>
      </div>
      <div className="mb-3 mt-4 d-flex flex-column">
        <NameLabel htmlFor="exampleInputEmail1" className="form-label">
          Featured image
        </NameLabel>
        {/* <input type="file" id="file" style={{ display: "none" }} /> */}
        <LabelFeatured
          type="button"
          onClick={() => {
            setModeUpload("featured");
            setImageBase64(imageFeatured.base64);
            setImageCaption(imageFeatured.imageCaption);
            setImagePreview(imageFeatured?.base64);
          }}
          data-bs-toggle="modal"
          data-bs-target="#uploadImage"
          role="button"
          className={`position-relative d-flex flex-column justify-content-center ${error[11] && "is-invalid"}`}
        >
          {featuredPreview || articleEdit?.image ? (
            <img src={featuredPreview === undefined && mode === "edit" ? articleEdit?.image : featuredPreview} style={{ width: "100%", overflow: "hidden" }} className=" position-absolute top-0" alt="..." />
          ) : (
            ""
          )}
          <div className="position-absolute text-center top-50 start-50 translate-middle">
            <i className="fa-regular fa-image fa-lg pb-2"></i>
            <div>{!featuredPreview ? "Upload Image" : "Change Image"}</div>
          </div>
        </LabelFeatured>
        <div class="invalid-feedback">error</div>
      </div>
      <div className="mb-3  mt-4">
        <NameLabel htmlFor="title" className="form-label">
          Title
        </NameLabel>
        <input
          type="text"
          className={`form-control ${error[8] && "is-invalid"}`}
          value={title === "" && mode === "edit" ? articleEdit?.title : title}
          onChange={(e) => setTitle(e.target.value)}
          name="title"
          id="title"
          placeholder="Add title ..."
          required
        />
        <div id="validationServer03Feedback" class="invalid-feedback">
          {error[8]}
        </div>
      </div>
      <div className="mb-3  mt-4">
        <NameLabel htmlFor="slug" className="form-label">
          Slug
        </NameLabel>
        <input type="text" className="form-control" value={slug === "" && mode === "edit" ? articleEdit?.slug : slug} onChange={(e) => setSlug(e.target.value)} name="slug" id="slug" placeholder="Add slug ..." required />
      </div>
      <div className="mb-3  mt-4">
        <NameLabel htmlFor="exampleFormControlTextarea1" className="form-label">
          Content
        </NameLabel>
        <textarea
          type="text"
          className="form-control"
          value={content === "" && mode === "edit" ? articleEdit?.content : content}
          onChange={(e) => setContent(e.target.value)}
          name="content"
          id="content"
          placeholder="Add content ..."
          rows="3"
          required
        ></textarea>
      </div>
      <div className="mb-3  mt-4 form-check">
        <input
          className="form-check-input me-2"
          style={{ width: "17px", height: "17px" }}
          type="checkbox"
          checked={!isSubArticle}
          onChange={() => {
            setIsSubArticle(!isSubArticle);
          }}
          id="flexCheckDefault"
        />
        <NameLabel className="form-check-label" htmlFor="flexCheckDefault">
          Sub Article
        </NameLabel>
      </div>
      {!isSubArticle && (
        <div className="mb-3 p-3" style={{ border: "1px solid gray" }}>
          {listSubArticle.map((subArticle) => (
            <SubArticleForm
              key={listSubArticle.id}
              subArticleImage={subArticleImage}
              subArticleImagePreview={subArticleImagePreview}
              setModeUpload={setModeUpload}
              subArticle={subArticle}
              removeSubArticle={removeSubArticle}
              titleSubArticle={titleSubArticle}
              setTitleSubArticle={setTitleSubArticle}
              slugSubArticle={slugSubArticle}
              setSlugSubArticle={setSlugSubArticle}
              contentSubArticle={contentSubArticle}
              setContentSubArticle={setContentSubArticle}
              typeSubArticle={typeSubArticle}
              // editSubArticle={editSubArticle}
              setTypeSubArticle={setTypeSubArticle}
              setSubArticleImagePreview={setSubArticleImagePreview}
              saveSubArticle={saveSubArticle}
              slugEdit={slugEdit}
              setSlugEdit={setSlugEdit}
              modeUploadImage={modeUploadImage}
              setModeUploadImage={setModeUploadImage}
              setImagePopUp={setImagePopUp}
              imageCaption={imageCaption}
              setImageCaption={setImageCaption}
              imageBase64={imageBase64}
              setImageBase64={setImageBase64}
              imageName={imageName}
              setImageName={setImageName}
              setImagePreview={setImagePreview}
              imagePreview={imagePreview}
            />
          ))}
          <h3>New Sub Article</h3>
          <SubArticleForm
            subArticleImage={subArticleImage}
            subArticleImagePreview={subArticleImagePreview}
            setModeUpload={setModeUpload}
            removeSubArticle={removeSubArticle}
            titleSubArticle={titleSubArticle}
            setTitleSubArticle={setTitleSubArticle}
            slugSubArticle={slugSubArticle}
            setSlugSubArticle={setSlugSubArticle}
            contentSubArticle={contentSubArticle}
            setContentSubArticle={setContentSubArticle}
            typeSubArticle="new Sub Article"
            setSubArticleImagePreview={setSubArticleImagePreview}
            modeUploadImage={modeUploadImage}
            setImagePopUp={setImagePopUp}
            imageCaption={imageCaption}
            setImageCaption={setImageCaption}
            imageBase64={imageBase64}
            setImageBase64={setImageBase64}
            imageName={imageName}
            setImageName={setImageName}
            setImagePreview={setImagePreview}
            imagePreview={imagePreview}
          />
          <div className="mb-3  mt-4">
            <Button type="button" onClick={() => addSubArticle()}>
              Add Sub Article
            </Button>
          </div>
        </div>
      )}
      <div className="mb-3  mt-4 form-check">
        <input
          className="form-check-input me-2"
          style={{ width: "17px", height: "17px" }}
          type="checkbox"
          value={isArticleGallery}
          onChange={() => {
            setIsArticleGallery(!isArticleGallery);
          }}
          id="flexCheckDefault"
        />
        <NameLabel className="form-check-label" htmlFor="flexCheckDefault">
          Gallery
        </NameLabel>
      </div>
      {isArticleGallery && (
        <div className="mb-3 p-3 d-flex flex-wrap" style={{ border: "1px solid gray" }}>
          {listImageGallery.map((imageGallery, index) => (
            <div
              type="button"
              onClick={() => {
                setModeUpload("editGallery");
                setModeUploadImage(true);
                setImageCaption(imageGallery.imageCaption);
                setImagePreview(imageGallery.base64);
                setImageName(imageGallery.filename);
                setImageBase64(imageGallery.base64);
                setIndexGallery(index);
              }}
              data-bs-toggle="modal"
              data-bs-target="#uploadImage"
              key={imageGallery.base64}
              className="pe-2 pb-2 position-relative"
            >
              <Button type="button" modeUpload="gallery" className="position-absolute top-0 end-0" onClick={() => removeImageGallery(imageGallery.base64)}>
                &#10005;
              </Button>
              <img src={imageGallery.base64} className="img-thumbnail" alt="..." style={{ width: "12vmax", height: "12vmax" }} />
            </div>
          ))}
          <div>
            <input type="file" id="file" style={{ display: "none" }} />
            <ButtonImage
              onClick={() => {
                setModeUpload("gallery");
              }}
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#uploadImage"
              className="d-flex flex-column jus"
            >
              {" "}
              <div>
                <i className="ps-3 fa-regular fa-image pe-3 fa-lg ps-lg-3"></i>
              </div>
              <div>Upload Image</div>
            </ButtonImage>
          </div>
        </div>
      )}
      <div className="mb-3  mt-4 form-check">
        <input
          className="form-check-input me-2"
          style={{ width: "17px", height: "17px" }}
          type="checkbox"
          checked={mode === "edit" && isLocation === undefined ? articleEdit?.hasMap : isLocation}
          onChange={() => {
            setIsLocation(!isLocation);
          }}
          id="flexCheckDefault"
        />
        <NameLabel className="form-check-label" htmlFor="flexCheckDefault">
          Location
        </NameLabel>
      </div>
      {isLocation && (
        <div className="mb-3 p-3" style={{ border: "1px solid gray" }}>
          <iframe
            src={`https://www.google.com/maps?q=${placeLatitude}, ${placeLongitude}&z=15&output=embed`}
            // -7.215650, 112.769650
            // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1662873.2451231668!2d139.76981209999997!3d35.50924044999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x605d1b87f02e57e7%3A0x2e01618b22571b89!2sTokyo%2C%20Jepang!5e0!3m2!1sid!2sid!4v1672185595475!5m2!1sid!2sid"
            width="100%"
            height="300"
            style={{ border: 0, marginBottom: "20px" }}
            allowFullScreen=""
            aria-hidden="false"
            tabIndex="0"
          />
          <div className="mb-3  mt-4">
            <NameLabel htmlFor="#placeName" className="form-label">
              Place Name
            </NameLabel>
            <input
              type="text"
              className="form-control"
              value={mode === "edit" && placeName === "" ? articleEdit.placeName : placeName}
              onChange={(e) => setPlaceName(e.target.value)}
              name="placeName"
              id="placeAddress"
              placeholder="Add name place ..."
            />
          </div>
          <div className="mb-3  mt-4">
            <NameLabel htmlFor="#placeAddress" className="form-label">
              Address
            </NameLabel>
            <input
              type="text"
              className="form-control"
              value={mode === "edit" && placeAddress === "" ? articleEdit.placeAddress : placeAddress}
              onChange={(e) => setPlaceAddress(e.target.value)}
              name="placeAddress"
              id="placeAddress"
              placeholder="Add address ..."
            />
          </div>
          <div className="mb-3 row mt-4">
            <div className="col">
              <NameLabel htmlFor="#placeLatitude" className="form-label">
                Latitude
              </NameLabel>
              <input
                type="text"
                className="form-control"
                value={mode === "edit" && placeLatitude === "" ? articleEdit.placeLatitude : placeLatitude}
                onChange={(e) => setPlaceLatitude(e.target.value)}
                name="placeLatitude"
                id="placeLatitude"
                placeholder="Add latitude ..."
              />
            </div>
            <div className="col">
              <NameLabel htmlFor="#placeLongitude" className="form-label">
                Longitude
              </NameLabel>
              <input
                type="text"
                className="form-control"
                value={mode === "edit" && placeLongitude === "" ? articleEdit.placeLongitude : placeLongitude}
                onChange={(e) => setPlaceLongitude(e.target.value)}
                name="placeLongitude"
                id="placeLongitude"
                placeholder="Add Longitude ..."
              />
            </div>
          </div>
        </div>
      )}
      <div className="d-flex justify-content-between">
        <div className="mb-3 col mt-4 me-2">
          <NameLabel className="form-label">Country</NameLabel>
          <select
            value={mode === "edit" && selectCountry === undefined ? articleEdit?.country.id : selectCountryId}
            className={`form-select  w-100 p-2 ${error[0] && "is-invalid"}`}
            onChange={function (event) {
              setSelectCountryId(event.target.value);
              setCountryCode(event.target.value);
              setSelectCountry(event.target.options[event.target.selectedIndex].text);
            }}
          >
            <option value=""></option>
            {countries.length
              ? countries.map((countries, index) => (
                  <option key={countries.id} value={countries?.id}>
                    {countries.name}
                  </option>
                ))
              : "LOADING"}
          </select>
          <div id="validationServer04Feedback" class="invalid-feedback">
            {error[0]}
          </div>
        </div>
        <div className="mb-3 col mt-4 me-2">
          <NameLabel htmlFor="exampleInputEmail1" className="form-label">
            Province
          </NameLabel>
          <select
            value={mode === "edit" && selectProvince === undefined ? articleEdit?.province.id : selectProvinceId}
            className="form-select w-100 p-2"
            onChange={function (event) {
              const index = event.target.selectedIndex;
              setSelectProvinceId(event.target.value);
              setStateCode(event.target.value);
              setSelectProvince(event.target.options[event.target.selectedIndex].text);
            }}
            required
          >
            <option value=""></option>
            {provinces.length
              ? provinces
                  .filter((province) => province.countryId === selectCountryId)
                  .map((provinces, index) => (
                    <option key={provinces.id} value={provinces.id}>
                      {provinces?.name}
                    </option>
                  ))
              : "LOADING"}
          </select>
        </div>
        <div className="mb-3 col mt-4 me-2">
          <NameLabel htmlFor="exampleInputEmail1" className="form-label">
            City
          </NameLabel>
          <select
            value={mode === "edit" && selectCity === undefined ? articleEdit?.city.name : selectCity}
            className="form-select w-100 p-2"
            onChange={function (event) {
              const index = event.target.selectedIndex;
              setSelectCity(event.target.value);
            }}
            required
          >
            <option value=""></option>
            {cities.length ? (
              cities
                .filter((cities) => cities.provinceId === selectProvinceId)
                .map((cities, index) => (
                  <option key={cities.id} value={cities.id}>
                    {cities?.name}
                  </option>
                ))
            ) : (
              <option>loading</option>
            )}
          </select>{" "}
        </div>
        <div className="mb-3 col mt-4">
          <NameLabel htmlFor="exampleInputEmail1" className="form-label">
            Category
          </NameLabel>
          <select
            value={mode === "edit" && selectCategory === undefined ? articleEdit?.category.name : selectCategory}
            className="form-select w-100 p-2"
            onChange={function (event) {
              const index = event.target.selectedIndex;
              setSelectCategory(event.target.value);
            }}
            required
          >
            <option value=""></option>
            {categories.length
              ? categories.map((category, index) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))
              : "LOADING"}
          </select>{" "}
        </div>
      </div>
      <div className="mb-3  mt-4">
        <NameLabel htmlFor="exampleInputEmail1" className="form-label">
          Label
        </NameLabel>

        <div className="mb-3 p-3 d-flex flex-wrap" style={{ border: "1px solid gray" }}>
          {listLabel.map((label, index) => (
            <Tag key={label}>
              <span className="pe-3">{label}</span>
              <button type="button" style={{ border: "none", borderRadius: "50%" }} onClick={() => removeLabel(label)}>
                &#10005;
              </button>
            </Tag>
          ))}
          <input onKeyDown={addLabel} style={{ flexGrow: "1", border: "none", outline: "none" }} type="text" placeholder="Add Topics" aria-label="default input example"></input>
        </div>
      </div>
      <CropImage />

      <UploadImageModal
        modeUpload={modeUpload}
        // encodeFileBase64={encodeFileBase64}
        imageGalleryPreview={imageGalleryPreview}
        addImageGallery={addImageGallery}
        // setImageBase64={setImageBase64}
        setImageGalleryPreview={setImageGalleryPreview}
        setFeaturedPreview={setFeaturedPreview}
        setModeUpload={setModeUpload}
        setImageFeatured={setImageFeatured}
        imageFeatured={imageFeatured}
        setSubArticleImagePreview={setSubArticleImagePreview}
        setSubArticleImage={setSubArticleImage}
        setNewImageGallery={setNewImageGallery}
        newImageGallery={newImageGallery}
        listImageGallery={listImageGallery}
        setListImageGallery={setListImageGallery}
        modeUploadImage={modeUploadImage}
        typeSubArticle={typeSubArticle}
        slugEdit={slugEdit}
        imagePopUp={imagePopUp}
        imageCaption={imageCaption}
        setImageCaption={setImageCaption}
        imageBase64={imageBase64}
        setImageBase64={setImageBase64}
        imageName={imageName}
        setImageName={setImageName}
        setImagePreview={setImagePreview}
        imagePreview={imagePreview}
        indexGallery={indexGallery}
        // addImageFeatured={addImageFeatured}
        // encodeFileBase64={encodeFileBase64}
      />
      <CropImage />

      {/* <CropImage /> */}
    </form>
  );
}
