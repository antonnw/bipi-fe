import { useState, useEffect } from "react";
import styled from "styled-components";

const NameLabel = styled.label`
  font-size: 1.3rem;
  padding-bottom: 0.7em;

  @media (max-width: 768px) {
    font-size: 1em;
  }
`;
const LabelFeatured = styled.label`
  width: 100%;
  aspect-ratio: 3/2;
  border: 1px dashed grey;
  font-size: 1rem;
  overflow: hidden;
  color: white;
  font-size: 0.7rem;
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

export function SubArticleForm({
  subArticleImage,
  subArticleImagePreview,
  setModeUpload,
  removeSubArticle,
  subArticle,
  titleSubArticle,
  setTitleSubArticle,
  slugSubArticle,
  setSlugSubArticle,
  contentSubArticle,
  setContentSubArticle,
  typeSubArticle,
  setTypeSubArticle,
  setSubArticleImagePreview,
  saveSubArticle,
  slugEdit,
  setSlugEdit,
  setModeUploadImage,
  setImagePopUp,
  imageCaption,
  setImageCaption,
  imageBase64,
  setImageBase64,
  imageName,
  setImageName,
  setImagePreview ,
  imagePreview 
  // editSubArticle,
}) {
  function editSubArticle(slugs) {
    if (subArticle.slug === slugs) {
      setSlugEdit(slugs);
    }
    setTitleSubArticle(subArticle.title);
    setSlugSubArticle(subArticle.slug);
    setContentSubArticle(subArticle.description);
    setSubArticleImagePreview(subArticle.image.base64);
  }

  const parseSlug = (value) => {
    const text = value.replace(/ /g, "-");
    setSlugSubArticle(text);
  };

  return (
    <div className="">
      <div className="mb-3 d-flex flex-column">
        <NameLabel htmlFor="exampleInputEmail1" className="form-label">
          Featured image
        </NameLabel>
        <input type="file" id="file" style={{ display: "none" }} />
        {typeSubArticle !== "new Sub Article" && subArticle.slug !== slugEdit ? (
          <LabelFeatured
            type="button"
            onClick={() => {
              setModeUpload("subArticle");
              setModeUploadImage(false);
              setImagePopUp(subArticle.image);
              setImageCaption(subArticle.image.imageCaption);
              setImagePreview(subArticle.image.base64);
              setImageBase64(subArticle.image.base64);
            }}
            data-bs-toggle="modal"
            data-bs-target="#uploadImage"
            className="position-relative d-flex flex-column justify-content-center"
          >
            <img src={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? subArticleImagePreview : subArticle?.image?.base64} style={{ width: "100%", overflow: "hidden" }} className=" position-absolute top-0" alt="..." />
          </LabelFeatured>
        ) : (
          <LabelFeatured
            type="button"
            onClick={() => {
              setModeUpload("subArticle");
              setModeUploadImage(true);
              setImagePopUp(subArticle.image);
              setImageCaption(subArticle.image.imageCaption);
              setImagePreview(subArticle.image.base64)
            }}
            data-bs-toggle="modal"
            data-bs-target="#uploadImage"
            className="position-relative d-flex flex-column justify-content-center"
          >
            <img src={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? subArticleImagePreview : subArticle?.image?.base64} style={{ width: "100%", overflow: "hidden" }} className=" position-absolute top-0" alt="..." />
            <div className="position-absolute text-center top-50 start-50 translate-middle">
              <i className="fa-regular fa-image fa-lg pb-2"></i>
              <div>{!subArticle?.image?.base64 ? "Upload Image" : "Change Image"}</div>
            </div>
          </LabelFeatured>
        )}
      </div>
      <div className="mb-3  mt-4">
        <div className="d-flex">
          <NameLabel htmlFor="title" className="form-label">
            Title
          </NameLabel>
          {typeSubArticle !== "new Sub Article" && (
            <div className="ms-auto">
              {subArticle.slug !== slugEdit && (
                <Button type="button" onClick={() => editSubArticle(subArticle.slug)}>
                  <i className="fa-regular fa-pen-to-square"></i> Edit
                </Button>
              )}
              {subArticle.slug === slugEdit && (
                <Button type="button" onClick={() => saveSubArticle(subArticle.slug)}>
                  <i className="fa-regular fa-save"></i> Save
                </Button>
              )}

              <Button type="button" onClick={() => removeSubArticle(subArticle.slug)}>
                &#10005;
              </Button>
            </div>
          )}
        </div>
        {typeSubArticle !== "new Sub Article" && subArticle.slug !== slugEdit ? (
          <input
            type="text"
            readOnly
            className="form-control"
            value={typeSubArticle === "new Sub Article" ? titleSubArticle : subArticle.title}
            onChange={(e) => {setTitleSubArticle(e.target.value); parseSlug(e.target.value);}}
            name="title"
            id="title"
            placeholder="Add title ..."
          />
        ) : (
          <input
            type="text"
            className="form-control"
            value={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? titleSubArticle : subArticle.title}
            onChange={(e) => {setTitleSubArticle(e.target.value); parseSlug(e.target.value);}}
            name="title"
            id="title"
            placeholder="Add title ..."
          />
        )}
      </div>
      <div className="mb-3  mt-4">
        <NameLabel htmlFor="slug" className="form-label">
          Slug
        </NameLabel>
        {typeSubArticle !== "new Sub Article" && subArticle.slug !== slugEdit ? (
          <input
            type="text"
            readOnly
            className="form-control"
            value={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? slugSubArticle : subArticle.slug}
            onChange={(e) => setSlugSubArticle(e.target.value)}
            name="slug"
            id="slug"
            placeholder="Add slug ..."
          />
        ) : (
          <input
            type="text"
            className="form-control"
            value={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? slugSubArticle : subArticle.slug}
            onChange={(e) => setSlugSubArticle(e.target.value)}
            name="slug"
            id="slug"
            placeholder="Add slug ..."
          />
        )}
      </div>
      <div className="mb-3  mt-4">
        <NameLabel htmlFor="exampleFormControlTextarea1" className="form-label">
          Content
        </NameLabel>
        {typeSubArticle !== "new Sub Article" && subArticle.slug !== slugEdit ? (
          <textarea
            type="text"
            readOnly
            className="form-control"
            value={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? contentSubArticle : subArticle.description}
            onChange={(e) => setContentSubArticle(e.target.value)}
            name="content"
            id="content"
            placeholder="Add content ..."
            rows="3"
          ></textarea>
        ) : (
          <textarea
            type="text"
            className="form-control"
            value={typeSubArticle === "new Sub Article" || subArticle.slug === slugEdit ? contentSubArticle : subArticle.description}
            onChange={(e) => setContentSubArticle(e.target.value)}
            name="content"
            id="content"
            placeholder="Add content ..."
            rows="3"
          ></textarea>
        )}
      </div>
      <hr />
    </div>
  );
}
