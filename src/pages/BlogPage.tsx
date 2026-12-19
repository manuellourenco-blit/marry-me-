import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BLOG_ARTICLES, UI_COPY } from '../data/content';
import { EditorialImage } from '../components/EditorialImage';

export const BlogPage: React.FC = () => {
  const { locale, articleSlug, navigate, openInquiry } = useApp();

  if (articleSlug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === articleSlug);

    if (!article) {
      return (
        <section className="mx-auto max-w-[780px] px-5 py-24 text-center sm:px-8">
          <h1 className="font-serif text-[36px] text-[#352B3D]">
            {locale === 'pt'
              ? 'Artigo não encontrado'
              : locale === 'es'
              ? 'Artículo no encontrado'
              : 'Article not found'}
          </h1>
          <button
            type="button"
            onClick={() => navigate('/blog')}
            className="mt-6 rounded-full border border-[#352B3D]/25 px-6 py-2.5 text-[14px] text-[#352B3D]"
          >
            {UI_COPY.blogPage.backToBlog[locale]}
          </button>
        </section>
      );
    }

    return (
      <article className="mx-auto max-w-[840px] px-4 pt-12 pb-24 sm:px-8 lg:pt-16">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex min-h-[40px] items-center gap-2 text-[13px] text-[#8E6478] transition-colors hover:text-[#FF765F]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>{UI_COPY.blogPage.backToBlog[locale]}</span>
        </button>

        <header className="mt-8">
          <p className="text-[13px] text-[#8E6478]">
            <span>{article.category[locale]}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{article.date[locale]}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{article.readTime[locale]}</span>
          </p>
          <h1 className="mt-3 font-serif text-[clamp(1.85rem,3.8vw,3.3rem)] font-medium leading-[1.1] text-[#352B3D]">
            {article.title[locale]}
          </h1>
        </header>

        <div className="mt-9 overflow-hidden rounded-3xl">
          <EditorialImage
            assetKey={article.image}
            alt={article.title[locale]}
            className="aspect-[16/10] w-full"
            priority
          />
        </div>

        <div className="mt-10 space-y-6 text-[16px] sm:text-[17px] leading-[1.78] text-[#352B3D]/90">
          {article.body[locale].map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-[#EDD3C7] pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-[24px] sm:text-[26px] text-[#352B3D]">
            {UI_COPY.home.ctaTitle[locale]}
          </p>
          <button
            type="button"
            onClick={() => openInquiry()}
            className="btn-sunrise min-h-[46px] w-full rounded-full px-6 py-3 text-center text-[11.5px] font-semibold leading-snug tracking-[0.07em] sm:w-auto sm:px-7 sm:text-[12px]"
          >
            {UI_COPY.home.heroPrimaryCta[locale]}
          </button>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-[#FFF9F6]">
      <section className="mx-auto max-w-[1320px] px-4 pt-12 pb-24 sm:px-8 lg:px-12 lg:pt-20 lg:pb-28">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#8E6478]">
            {UI_COPY.blogPage.kicker[locale]}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.9rem)] font-medium leading-[1.06] text-[#352B3D]">
            {UI_COPY.blogPage.title[locale]}
          </h1>
          <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.7] text-[#352B3D]/80">
            {UI_COPY.blogPage.lead[locale]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {BLOG_ARTICLES.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/blog/${post.slug}`);
              }}
              className="group flex flex-col border-b border-[#EDD3C7] pb-10"
            >
              <div className="overflow-hidden rounded-3xl">
                <EditorialImage
                  assetKey={post.image}
                  alt={post.title[locale]}
                  className="aspect-[4/3] w-full"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-5 text-[12px] text-[#8E6478]">
                <span>{post.category[locale]}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{post.date[locale]}</span>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span>{post.readTime[locale]}</span>
              </p>
              <h2 className="mt-2 font-serif text-[25px] min-[375px]:text-[30px] leading-[1.2] text-[#352B3D]">
                {post.title[locale]}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#8E6478]">
                {post.excerpt[locale]}
              </p>
              <span className="mt-5 text-[13px] font-semibold text-[#FF765F]">
                {UI_COPY.blogPage.readMore[locale]} →
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
