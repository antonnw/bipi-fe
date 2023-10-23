import { Helmet } from "react-helmet";
import data from "../data/data.json";
export function Metadata(props) {
  const urlPage = props.page.split('/');
  const page = urlPage[3].split('?');
  const metaData = data.websitePage.filter(data => data.page === page[0] )

  const title = props?.userProfile !== undefined 
                ? props?.userProfile?.username + " - Bipi Traveller Profile" 
                : props?.article?.title
                  ? props.article.title
                  : metaData[0]?.title

  const keyword = props?.userProfile !== undefined 
                  ? props?.userProfile?.traveler?.name 
                  : props?.article?.SEOKeyword
                    ? props.article.SEOKeyword
                    : metaData[0]?.keyword

  const description = props?.userProfile !== undefined 
                      ? props?.userProfile?.articles?.length + " Post " + props?.userProfile?.statistic?.totalLikes + " Likes - " + props?.userProfile?.traveler?.bio 
                      : props?.article?.SEODescription
                        ? props.article.SEODescription
                        : metaData[0]?.description

  const og_image = props?.userProfile !== undefined 
                    ? props?.userProfile?.traveler?.image 
                    : props?.article?.image
                      ? props.article.image
                      : 'https://drive.bipi.world/logo/BipiLogoBlack.png'

  const og_title = ''
  const og_description = props?.userProfile !== undefined 
                          ? props?.userProfile?.articles?.length + " Post " + props?.userProfile?.statistic?.totalLikes + " Likes - " + props?.userProfile?.traveler?.bio 
                          : metaData[0]?.description

  const twitter_card = 'summary_large_image'
  const twitter_title = props?.userProfile !== undefined 
                        ? props?.userProfile?.username + " - Bipi Traveller Profile" 
                        : metaData[0]?.title

  const twitter_description = props?.userProfile !== undefined 
                              ? props?.userProfile?.articles?.length + " Post " + props?.userProfile?.statistic?.totalLikes + " Likes - " + props?.userProfile?.traveler?.bio 
                              : metaData[0]?.description

  const twitter_image = props?.userProfile !== undefined 
                        ? props?.userProfile?.traveler?.image 
                        : props?.article
                          ? props?.article?.image
                          : 'https://drive.bipi.world/logo/BipiLogoBlack.png'

  return (
    <Helmet>
      <meta charSet="utf-8" />
      <title>{title}</title>
      <meta name="keywords" content={keyword} />
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:image" content={og_image} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={og_image} />
      <meta name="twitter:card" content={twitter_card} />
      {/* {metaData[0]?.noIndex === "true" &&
      } */}
      <meta name="robots" content="noindex, nofollow" />
      <meta name="referrer" content="no-referrer" />
    </Helmet>
  );
}
