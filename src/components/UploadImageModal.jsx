/* eslint-disable jsx-a11y/anchor-is-valid */
import styled from "styled-components";
import { useState } from "react";
import { OpenCrop } from "../components";
import Cropper from "react-easy-crop";
import getCroppedImg from "./cropImage/EasyCrop";

const NameLabel = styled.label`
  font-size: 1.3rem;
  padding-bottom: 0.7em;

  @media (max-width: 768px) {
    font-size: 1em;
  }
`;
const LabelGallery = styled.label`
  width: 100%;
  height: 300px;
  border: 1px dashed grey;
  text-align: center;
  ${"" /* padding-top: 5vmax; */}
  line-height: 2em;
  font-size: 1rem;
  background-color: #aaaaaa;
  color: white;

  &:hover {
    color: black;
  }
`;

const Button = styled.button`
  background: transparent;
  border-radius: 4px;
  ${"" /* border: 2px solid palevioletred; */}
  ${"" /* color: palevioletred; */}
  margin: 0 0.5em;
  padding: 0.25em 0.75em;
  font-size: 0.9rem;
  border: 1px solid black;

  @media (max-width: 768px) {
    font-size: 0.5rem;
  }
`;
export function UploadImageModal({
  newImageGallery,
  setListImageGallery,
  listImageGallery,
  setSubArticleImage,
  setSubArticleImagePreview,
  setImageFeatured,
  setModeUpload,
  setFeaturedPreview,
  modeUpload,
  imageGalleryPreview,
  addImageGallery,
  setImageGalleryPreview,
  modeUploadImage,
  imagePopUp,
  imageCaption,
  setImageCaption,
  imageFeatured,
  imageBase64,
  setImageBase64,
  imageName,
  setImageName,
  setImagePreview,
  imagePreview,
  indexGallery,
  imageEdit,
}) {

  async function reduce_image_file_size(base64Str, MAX_WIDTH = 1275, MAX_HEIGHT = 850) {
    let resized_base64 = await new Promise((resolve) => {
        let img = new Image()
        img.src = base64Str
        img.onload = () => {
            let canvas = document.createElement('canvas')
            let width = img.width
            let height = img.height

            if (width > height) {
                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width
                    width = MAX_WIDTH
                }
            } else {
                if (height > MAX_HEIGHT) {
                    width *= MAX_HEIGHT / height
                    height = MAX_HEIGHT
                }
            }
            canvas.width = width
            canvas.height = height
            let ctx = canvas.getContext('2d')
            ctx.drawImage(img, 0, 0, width, height)
            resolve(canvas.toDataURL()) // this will return base64 image results after resize
        }
    });
    setImageBase64(resized_base64)
    return resized_base64;
}


  const encodeFileBase64 = (file) => {
    var reader = new FileReader();
    if (file) {
      reader.readAsDataURL(file);
      reader.onload = () => {
        var Base64 = reader.result;
        // return Base64;
        // console.log(Base64);
        reduce_image_file_size(Base64)
        setImageBase64(Base64);
      };
      reader.oneerror = (error) => {
        console.log("error: ", error);
      };
    }
  };

  function addImage() {
    
    if (modeUpload === "featured") {
      setImageFeatured({
        filename: imageName,
        base64: imageBase64,
        imageCaption: imageCaption,
      });
      setFeaturedPreview(imagePreview);
    }
    if (modeUpload === "subArticle") {
      setSubArticleImagePreview(imagePreview);
      setSubArticleImage({
        filename: imageName,
        base64: imageBase64,
        imageCaption: imageCaption,
      });
      // console.log(imagePreview)
    }
    if (modeUpload === "gallery") {
      setImageGalleryPreview(imagePreview);
      // setNewImageGallery()
      setListImageGallery([
        ...listImageGallery,
        {
          filename: imageName,
          base64: imageBase64,
          imageCaption: imageCaption,
        },
      ]);
      addImageGallery(newImageGallery);
    }
    if (modeUpload === "editGallery") {
      const updateImage = {
        filename: imageName,
        base64: imageBase64,
        imageCaption: imageCaption,
      };

      const updatedGallery = [...listImageGallery];
      updatedGallery[indexGallery] = updateImage;
      setListImageGallery(updatedGallery);
      // console.log(editGalleryIndex)
    }
    setImagePreview("");
    setImageName("");
    setImageBase64("");
    setImageCaption("");
  }
  // console.log(modeUpload);
  const [reviewCrop, setReviewCrop] = useState();
  const [imgBlob, setImgBlob] = useState();
  function handleUpload(e) {
    let uploaded = e.target.files[0];
    // setImageGallery(uploaded);
    // console.log(uploaded);
    setReviewCrop(URL.createObjectURL(uploaded));
    // console.log(URL.createObjectURL(uploaded));
    // encodeFileBase64(uploaded);
    // setImageName(uploaded.name);
    setOpenCrop(true);
    // if (modeUpload === "featured") {
    //   setFeaturedPreview(URL.createObjectURL(uploaded));
    //   setImageFeatured({
    //     filename: "",
    //     base64: "",
    //   });
    //   // setModeUpload();
    // }
    // if (modeUpload === undefined) {
    //   setImageGalleryPreview(URL.createObjectURL(uploaded));
    // }
  }
  // console.log(imagePreview);
  const [openCrop, setOpenCrop] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [loading, setLoading] = useState();

  const cropComplete = (croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  };
  const zoomPercent = (value) => {
    return `${Math.round(value * 33.3)}%`;
  };
  const cropImage = async () => {
    setLoading(true);
    try {
      const { file, url } = await getCroppedImg(reviewCrop, croppedAreaPixels, rotation);
      setImagePreview(url);
      encodeFileBase64(file);

      // console.log(file);
      setOpenCrop(false);
    } catch (error) {
      console.log(error);
    }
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
    if (reviewCrop === undefined) {
      setReviewCrop(URL.createObjectURL(file));
    }
  }
  if (reviewCrop === undefined && imageEdit !== undefined) {
    URLtoFile(imageEdit);
  }

  // console.log(URLtoFile(imageEdit));
  // console.log(reviewCrop);
  // console.log(imageEdit);
  return (
    <div className="modal fade" id="uploadImage" aria-hidden="true" aria-labelledby="uploadImageLabel" tabIndex="0">
      <div className="modal-dialog" style={{ display: "block" }}>
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5" id="exampleModalLabel">
              Image
            </h1>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            {openCrop === false ? (
              <>
                {modeUploadImage === true && (
                  <div className="mb-3 mt-4 d-flex flex-column">
                    <input onChange={handleUpload} accept="image/*" type="file" id="imagePreview" style={{ display: "none" }} />
                    <LabelGallery htmlFor="imagePreview" className="position-relative d-flex flex-column justify-content-center">
                      {imagePreview && <img src={imageBase64} style={{ width: "100%", height: "300px" }} className="img-fluid position-absolute top-0" alt="..." />}

                      <div className="position-absolute top-50 start-50 translate-middle">
                        <div>
                          <i className="ps-3 fa-regular fa-image pe-3 fa-lg ps-lg-3"></i>
                        </div>
                        <div>{!imagePreview ? "Upload Image" : "Change Image"}</div>
                      </div>
                    </LabelGallery>
                    {imageBase64 && (
                      <button className="btn btn-primary" onClick={() => setOpenCrop(true)}>
                        <i className="fa-solid fa-crop-simple pe-2"> </i>Crop
                      </button>
                    )}
                  </div>
                )}
                {modeUploadImage === false && (
                  <div className="mb-3 mt-4 d-flex flex-column">
                    <LabelGallery htmlFor="imagePreview" className="position-relative d-flex flex-column justify-content-center">
                      {imagePreview && <img src={imageBase64} style={{ width: "100%", height: "300px" }} className="img-fluid position-absolute top-0" alt="..." />}
                    </LabelGallery>
                  </div>
                )}
                <div className="mb-3  mt-4">
                  <NameLabel htmlFor="imageCaption" className="form-label">
                    Caption Image
                  </NameLabel>
                  {modeUploadImage === true ? (
                    <input type="text" className="form-control" value={imageCaption} onChange={(e) => setImageCaption(e.target.value)} name="imageCaption" id="imageCaption" placeholder="Add caption image ..." />
                  ) : (
                    <input type="text" readOnly className="form-control" value={imageCaption} onChange={(e) => setImageCaption(e.target.value)} name="imageCaption" id="imageCaption" placeholder="Add caption image ..." />
                  )}
                </div>
              </>
            ) : (
              <>
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <Cropper image={reviewCrop ? reviewCrop : imageEdit} crop={crop} zoom={zoom} rotation={rotation} aspect={3 / 2} onZoomChange={setZoom} onRotationChange={setRotation} onCropChange={setCrop} onCropComplete={cropComplete} />
              </>
            )}
          </div>
          {modeUploadImage === true && openCrop === false ? (
            <div className="modal-footer">
              <button type="button" className="btn btn-outline-dark" data-bs-dismiss="modal">
                Cancel
              </button>
              <button type="button" className="btn btn-dark" data-bs-dismiss="modal" onClick={addImage}>
                Upload
              </button>
            </div>
          ) : (
            <div className="modal-footer d-flex flex-column">
              <div>
                <label htmlFor="customRange2" className="form-label">
                  Zoom : {zoomPercent(zoom)}
                </label>
                <input type="range" className="form-range" min="1" max="3" step="0.1" value={zoom} onChange={(e) => setZoom(e.target.value)} id="customRange2"></input>
              </div>
              <div>
                <label htmlFor="customRange2" className="form-label">
                  Rotation : {rotation}
                </label>
                <input type="range" className="form-range" min="0" max="360" value={rotation} onChange={(e) => setRotation(e.target.value)} id="customRange2"></input>
              </div>
              <div>
                <button type="button" className="btn btn-outline-dark me-2" onClick={() => setOpenCrop(false)}>
                  Cancel
                </button>
                <button type="button" className="btn btn-dark" onClick={cropImage}>
                  Crop
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
