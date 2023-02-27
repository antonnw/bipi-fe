import { useState, useEffect } from "react";
import * as articlesData from "../data/articles";

export function RecommendedTopics(props) {
  const [tags, setTags] = useState([]);
  useEffect(async () => {
    const queryParam = "?limit=6";
    const res = await articlesData.getTags(queryParam);
    if (res.code !== 200) {
    }
    setTags(() => res.data);
    // console.log({ res });
  }, []);
  
  return (
    <div className="col-12">
      <h4>Recommended Topics</h4>
      <div className="d-flex flex-wrap gap-3">
        {tags.length
          ? tags.map((tag, index) => (
              <a href={`/article-list?byTag=${tag.name}&orderBy=Newest`} key={tag.id} className="btn btn-outline-dark py-1 px-3">
                {tag.name}
              </a>
            ))
          : "LOADING"}
      </div>
    </div>
  );
}
