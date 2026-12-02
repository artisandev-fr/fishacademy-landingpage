import { getFeaturedPosts, getLatestPosts } from '@/lib/ghost'
import Hero from '@/components/Hero'
import StatsStrip from '@/components/StatsStrip'
import HowItWorksSteps from '@/components/HowItWorksSteps'
import SolutionPreview from '@/components/SolutionPreview'
import BlogSection from '@/components/BlogSection'
import CtaSection from '@/components/CtaSection'
import SoftwareTeaser from '@/components/SoftwareTeaser'
import JsonLd from '@/components/JsonLd'
import { SITE_URL } from '@/lib/links'
import { ORGANIZATION_JSON_LD, SITE_NAME, buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  absoluteTitle: 'Fish Academy - Organisez vos parties de poker entre amis',
  description:
    'Application gratuite pour organiser vos parties de poker entre amis : caves et recaves, tournois, classements de saison et comptes du groupe.',
  path: '/',
})

export const revalidate = 300 // ISR: revalidate every 5 minutes

async function getHomePageData() {
  const [featuredPosts, latestPosts] = await Promise.all([getFeaturedPosts(1), getLatestPosts(4)])

  const featuredPost = featuredPosts[0] || null
  // Filter out the featured post from latest posts to avoid duplicates
  const filteredLatestPosts = latestPosts.filter((post) => post.id !== featuredPost?.id).slice(0, 3)

  return { featuredPost, latestPosts: filteredLatestPosts }
}

export default async function HomePage() {
  const { featuredPost, latestPosts } = await getHomePageData()

  return (
    <>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            ...ORGANIZATION_JSON_LD,
            description:
              'Application gratuite pour organiser ses parties de poker entre amis : communautés, saisons, classements, cash game et tournois.',
            contactPoint: {
              '@type': 'ContactPoint',
              email: 'contact@fishacademy.fr',
              contactType: 'customer service',
              availableLanguage: 'French',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: 'fr-FR',
            publisher: { '@id': `${SITE_URL}/#organization` },
          },
        ]}
      />

      <Hero />
      <StatsStrip />
      <SolutionPreview />
      <HowItWorksSteps />
      <SoftwareTeaser />
      <BlogSection featuredPost={featuredPost} latestPosts={latestPosts} />
      <CtaSection location="home_cta" />
    </>
  )
}
