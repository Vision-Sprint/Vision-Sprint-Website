export const blogPostsQuery = `*[
  _type == "blogPost" && defined(slug.current) && publishedAt <= now()
] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  featured,
  seoTitle,
  seoDescription,
  publishedAt,
  "author": author->name,
  "authorImage": author->image.asset->url,
  "authorImageAlt": author->image.alt,
  "categories": categories[]->title,
  "coverImage": coverImage.asset->url,
  "coverImageAlt": coverImage.alt
}`;

export const blogPostQuery = `*[
  _type == "blogPost" && slug.current == $slug && publishedAt <= now()
][0] {
  _id,
  title,
  "slug": slug.current,
  excerpt,
  seoTitle,
  seoDescription,
  body[]{
    ...,
    _type == "image" => { ..., "url": asset->url }
  },
  publishedAt,
  "author": author->name,
  "authorImage": author->image.asset->url,
  "authorImageAlt": author->image.alt,
  "categories": categories[]->title,
  "coverImage": coverImage.asset->url,
  "coverImageAlt": coverImage.alt
}`;
