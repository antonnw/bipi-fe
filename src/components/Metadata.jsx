import { Helmet } from "react-helmet";
import blankImg from "../assets/images/404.svg";
import data from "../data/data.json";
import axios from "axios";
import { useState, useEffect } from "react";
import { BASE_URL_PAGE } from "../config/config";
export function Metadata(props) {
  // console.log(data.websitePage[0].page);
  // console.log(data.websitePage[0].page, props.page);
  const metaData = data.websitePage.filter(data => data.page === props.page )
  console.log(metaData[0].title);

  
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{metaData[0].title}</title>
      <meta property="og:image" content={blankImg} />
      <meta name="keyword" content={metaData[0].keyword} />
      <meta name="description" content={metaData[0].description} />
      <meta property="og:description" content={metaData[0].description}></meta>
      <meta property="twitter:title" content={metaData[0].metaTitle}></meta>
      <meta property="twitter:description" content={metaData[0].description}></meta>
      <meta name="twitter:card" content="summary_large_image"></meta>
      <meta property="twitter:image" content={metaData[0].image}></meta>
      {metaData[0].noIndex === "true" &&
        <meta name="robots”" content="noindex, follow" />
      }
    </Helmet>
  );
}
