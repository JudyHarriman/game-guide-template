"use client";

import { Footer as FooterType } from "@/types/blocks/footer";
import Icon from "@/components/icon";
import Link from "next/link";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Footer({ footer }: { footer: FooterType }) {
  const params = useParams();
  const locale = params.locale as string;

  if (footer.disabled) {
    return null;
  }

  return (
    <footer>
      <div className="container py-12">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Brand */}
          {footer.brand && (
            <div className="space-y-4 lg:col-span-4">
              <Link href={footer.brand.url || "/"} className="flex items-center gap-2">
                {footer.brand.logo && (
                  <img
                    src={footer.brand.logo.src}
                    alt={footer.brand.logo.alt}
                    className="size-8"
                  />
                )}
                <span className="text-lg font-semibold">{footer.brand.title}</span>
              </Link>
              <p className="text-muted-foreground">{footer.brand.description}</p>
            </div>
          )}

          {/* Navigation */}
          {footer.nav?.items?.length ? (
            <div className="lg:col-span-8">
              <div className="flex flex-wrap justify-end gap-28">
                {footer.nav.items.map((item, i) => (
                  <div key={i} className="space-y-4">
                    <h4 className="text-sm font-semibold">{item.title}</h4>
                    <ul className="space-y-2">
                      {item.children?.map((iitem, ii) => (
                        <li key={ii}>
                          <Link
                            href={iitem.url?.startsWith('http') ? iitem.url : `/${locale}${iitem.url || '/'}`}
                            target={iitem.target}
                            className="text-sm text-muted-foreground hover:text-foreground"
                          >
                            {iitem.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Agreement */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center text-sm text-muted-foreground md:flex-row md:text-left">
          <div>{footer.copyright}</div>
          <div className="flex gap-4">
            {footer.agreement?.items?.map((item, i) => (
              <Link
                key={i}
                href={item.url || '/'}
                className="hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
