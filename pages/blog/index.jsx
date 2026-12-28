import React from "react";
import Link from "next/link";
import { NextSeo } from "next-seo";
import JsonLd from "@/components/JsonLd";
import { blogPosts } from "@/lib/blogs";
import { blogIndexSchema } from "@/lib/schema";

const PAGE_URL = "https://www.markrich.in/blog/";
const META_TITLE = "Blog | Markrich Solutions";
const META_DESCRIPTION =
  "Read the Markrich Solutions blog for practical articles on generative AI, corporate training and workforce upskilling for businesses in India.";

const Blog = () => (
  <>
    <JsonLd data={blogIndexSchema} />
    <NextSeo
      title={META_TITLE}
      description={META_DESCRIPTION}
      canonical={PAGE_URL}
      openGraph={{
        url: PAGE_URL,
        title: META_TITLE,
        description: META_DESCRIPTION,
        siteName: "Markrichsolutions",
      }}
    />
    <section className="px-12 py-16 lg:px-4">
      <div className="container mx-auto max-w-[1200px] flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-[52px] leading-tight font-semibold tracking-tighter md:text-3xl">
            Markrich Solutions <span className="text-[#F58A07]">Blog</span>
          </h1>
          <p className="max-w-[700px] text-[#18181B]">
            Practical articles on generative AI, corporate training and
            workforce upskilling.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 lg:grid-cols-2 md:grid-cols-1">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm"
            >
              <img
                src={post.image}
                alt={post.imageAlt}
                width={1400}
                height={700}
                className="h-auto w-full"
              />
              <div className="flex flex-col gap-3 p-6">
                <time dateTime={post.date} className="text-sm text-slate-600">
                  {post.dateLabel}
                </time>
                <h2 className="text-xl font-semibold leading-snug transition group-hover:text-[#F58A07]">
                  {post.title}
                </h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Blog;
