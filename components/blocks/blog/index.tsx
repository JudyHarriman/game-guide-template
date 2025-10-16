"use client";

import { ArrowRight } from "lucide-react";
import { Blog as BlogType } from "@/types/blocks/blog";
import { useRef } from "react";

export default function Blog({ blog }: { blog: BlogType }) {
  if (blog.disabled) {
    return null;
  }

  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section className="w-full py-12 md:py-16 relative z-0">
      <div className="container px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10">
          {blog.label && (
            <p className="text-xs font-medium uppercase tracking-wider text-primary mb-3">
              {blog.label}
            </p>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4 mx-auto max-w-3xl text-pretty">
            {blog.title}
          </h1>
          {blog.description && (
            <p className="text-muted-foreground md:text-lg mx-auto max-w-2xl">
              {blog.description}
            </p>
          )}
        </div>

        <div ref={containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-min">
          {blog.items?.map((item, idx) => (
            <a
              key={idx}
              href={item.url || `/${item.locale}/posts/${item.slug}`}
              target={item.target || "_self"}
              className="group block"
            >
              <div className="overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:shadow-md">
                {item.cover_url && (
                  <div className="overflow-hidden">
                    <img
                      src={item.cover_url}
                      alt={item.title || ""}
                      className="aspect-[16/9] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <h2 className="text-xl font-semibold mb-3">
                    {item.title}
                  </h2>
                  <h3 className="text-muted-foreground mb-4">
                    {item.description}
                  </h3>
                  {blog.read_more_text && (
                    <p className="flex items-center text-primary font-medium group-hover:underline">
                      {blog.read_more_text}
                      <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                    </p>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
