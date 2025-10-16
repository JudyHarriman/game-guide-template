"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";

import Crumb from "./crumb";
import Markdown from "@/components/markdown";
import { Post } from "@/types/post";
import moment from "moment";

export default function BlogDetail({ post }: { post: Post }) {
  return (
    <section className="py-16">
      <div className="container">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="order-1 lg:order-1 lg:col-span-9">
            <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
              <Crumb post={post} />
              <h1 className="mb-7 mt-9 max-w-3xl text-2xl font-bold md:mb-10 md:text-4xl">
                {post.title}
              </h1>
              <div className="flex items-center gap-3 text-sm md:text-base mb-6">
                {post.author_avatar_url && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarImage
                      src={post.author_avatar_url}
                      alt={post.author_name}
                    />
                  </Avatar>
                )}
                <div>
                  {post.author_name && (
                    <a href="javascript:void(0)" className="font-medium">
                      {post.author_name}
                    </a>
                  )}

                  <span className="ml-2 text-muted-foreground">
                    on {post.created_at && moment(post.created_at).fromNow()}
                  </span>
                </div>
              </div>
              {post.content && <Markdown content={post.content} />}
            </div>
          </div>
          <div className="order-2 mt-6 lg:mt-0 lg:order-2 lg:col-span-6 lg:col-start-10">
            <div className="lg:sticky lg:top-8">
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
