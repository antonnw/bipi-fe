import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";
import styled from "styled-components";

const NameLabel = styled.label`
  font-size: 1.3rem;
  padding-bottom: 0em;
  color:white;

  @media (max-width: 768px) {
    font-size: 1em;
  }
`;

const SuggestionsArticle = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid #d4d4d4;
  background-color: #f7f7f7;
  border-radius: 0 0 10px 10px;
  max-height: 200px;
  overflow: scroll;
  width:100%;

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
  idSubArticle,
  setSlugSubArticle,
  contentSubArticle,
  setContentSubArticle,
  typeSubArticle,
  setTypeSubArticle,
  setSubArticleImagePreview,
  saveSubArticle,
  idEdit,
  setIdEdit,
  setShowSuggestionsArticle,
  showSuggestionsTitle,
  articles,
  setSelectArticleId
  
  // editSubArticle,
}) {
  function editSubArticle(id) {
    if (subArticle.id === id) {
      setIdEdit(id);
      setContentSubArticle(subArticle.description)
    }
    setTitleSubArticle(subArticle.title);
    setSelectArticleId(subArticle.id);
    setContentSubArticle(subArticle.description);
  }

  const handleSuggestionArticle = (suggestion) => {
    setSuggestionsArticleValue("");
    setSelectArticleId(suggestion.id);
    setShowSuggestionsArticle(false);
    setTitleSubArticle(suggestion.title)
    setContentSubArticle(suggestion.content);

    // setSuggestionsArticleValue("");
  };

  const [title, setTitle] = useState("");

  useEffect(() => {
    const getArticles = async () => {
      const queryParam = "/" + subArticle?.id;
      const res = await articlesData.getArticles(queryParam);

      if (res.code !== 200) {
      }
      setTitle(() => res?.data?.title);
    };

    getArticles();
  }, []);


  const [suggestionsArticleValue, setSuggestionsArticleValue] = useState("");

  const suggestionsArticle = articles?.filter((article) => article.title.toLowerCase().includes(suggestionsArticleValue.toLowerCase()));
  console.log(suggestionsArticleValue)

  return (
    <div className="">
      <div className="mb-3  mt-4">
        <div className="d-flex">
          <NameLabel htmlFor="title" className="form-label">
            Title
          </NameLabel>
          {typeSubArticle !== "new Sub Article" && (
            <div className="ms-auto">
              {subArticle.id !== idEdit && (
                <Button type="button" onClick={() => editSubArticle(subArticle.id)}>
                  <i className="fa-regular fa-pen-to-square"></i> Edit
                </Button>
              )}
              {subArticle.id === idEdit && (
                <Button type="button" onClick={() => saveSubArticle(subArticle.id)}>
                  <i className="fa-regular fa-save"></i> Save
                </Button>
              )}

              <Button type="button" onClick={() => removeSubArticle(subArticle.id)}>
                &#10005;
              </Button>
            </div>
          )}
        </div>
        {typeSubArticle !== "new Sub Article"  ? (
          <input
            readOnly
            className="form-control"
            value={typeSubArticle === "new Sub Article" ? titleSubArticle : title}
            onFocus={() => {setShowSuggestionsArticle(true); console.log("hai")}}
            onChange={(e) => {setSuggestionsArticleValue(titleSubArticle); setTitleSubArticle(e.target.value)}}
            name="title"
            id="title"
            placeholder="Add title ..."
          />
        ) : (
          <input
            name="title"
            id="title"
            className="form-control"
            placeholder="Choose article"
            style={{ flexGrow: "1",  outline: "none" }}
            value={typeSubArticle === "new Sub Article" || subArticle.id === idEdit ? titleSubArticle : subArticle.title}
            onFocus={() => {setShowSuggestionsArticle(true);}}
            onChange={(e) => {setSuggestionsArticleValue(e.target.value); setTitleSubArticle(e.target.value)}}
          />
        )}
        {showSuggestionsTitle && (
              <SuggestionsArticle className="suggestions">
                {suggestionsArticle.length
                  ? suggestionsArticle.map((article, index) => (
                      <li key={article.id} onClick={() =>{ handleSuggestionArticle(article);console.log(article)}}>
                        {article.title}
                      </li>
                    ))
                  : ""}
              </SuggestionsArticle>
            )}
      </div>

      <div className="mb-3  mt-4">
        <NameLabel htmlFor="exampleFormControlTextarea1" className="form-label">
          Content
        </NameLabel>
        {typeSubArticle !== "new Sub Article" && subArticle.id !== idEdit ? (
          <textarea
            type="text"
            readOnly
            className="form-control"
            value={typeSubArticle === "new Sub Article" || subArticle.id === idEdit ? contentSubArticle : subArticle.description}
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
            value={typeSubArticle === "new Sub Article" || subArticle.id === idEdit && contentSubArticle !== undefined ? contentSubArticle : subArticle.description}
            onChange={(e) => setContentSubArticle(e.target.value)}
            name="content"
            id="content"
            placeholder="Add content ..."
            rows="3"
          ></textarea>
        )}
      </div>
    </div>
  );
}
