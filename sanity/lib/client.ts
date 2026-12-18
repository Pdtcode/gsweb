// The website's Sanity reads (server only), with a key and published documents
// only, so they keep working with the dataset private. See lib/sanity-read.ts.
export { sanityReadClient as client } from '@/lib/sanity-read'
