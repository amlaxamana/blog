import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello, I am Aaron M. Laxamana, 21 years old, living in Masantol, Pampanga, Philippines. My hobbies include playing the guitar and collecting Legos. I also enjoy riding my motorcycle not just to explore new places, but to give myself time to think and reflect. My favourite music is What a Beautiful Name It Is, as it helps me stay motivated and grounded. My favorite food is Caesar salad because it’s healthy and refreshing. Five years from now, I see myself working in the IT industry with a specialization in software development, while also running my own business.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}