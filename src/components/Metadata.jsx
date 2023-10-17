import { Helmet } from "react-helmet";
import data from "../data/data.json";
export function Metadata(props) {
  const urlPage = props.page.split('/');
  const page = urlPage[3].split('?');
  const metaData = data.websitePage.filter(data => data.page === page[0] )
  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{props?.userProfile !== undefined ? props?.userProfile?.username + " - Bipi Traveller Profile" : metaData[0]?.title}</title>
      {props?.article && 
        <title>{props?.article?.title}</title>
      }
      <meta property="og:image" content={props?.userProfile !== undefined ? props?.userProfile?.traveler?.image : props?.article?.image} />
      <meta name="keyword" content={props?.userProfile !== undefined ? props?.userProfile?.traveler?.name : metaData[0]?.keyword} />
      <meta name="description" content={props?.userProfile !== undefined ? props?.userProfile?.articles?.length + " Post " + props?.userProfile?.statistic?.totalLikes + " Likes - " + props?.userProfile?.traveler?.bio : metaData[0]?.description} />
      <meta property="og:description" content={props?.userProfile !== undefined ? props?.userProfile?.articles?.length + " Post " + props?.userProfile?.statistic?.totalLikes + " Likes - " + props?.userProfile?.traveler?.bio : metaData[0]?.description}></meta>
      <meta property="twitter:title" content={props?.userProfile !== undefined ? props?.userProfile?.username + " - Bipi Traveller Profile" : metaData[0]?.title}></meta>
      <meta property="twitter:description" content={props?.userProfile !== undefined ? props?.userProfile?.articles?.length + " Post " + props?.userProfile?.statistic?.totalLikes + " Likes - " + props?.userProfile?.traveler?.bio : metaData[0]?.description}></meta>
      <meta name="twitter:card" content="summary_large_image"></meta>
      <meta property="twitter:image" content={props?.userProfile !== undefined ? props?.userProfile?.traveler?.image : props?.article?.image}></meta>
      {metaData[0]?.noIndex === "true" &&
        <meta name="robots" content="noindex, follow" />
      }
      <meta name="referrer" content="no-referrer" />
    </Helmet>
  );
}
