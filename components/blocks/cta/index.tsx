import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";
import Link from "next/link";
import { Section as SectionType } from "@/types/blocks/section";

export default function CTA({ section }: { section: SectionType }) {
  if (section.disabled) {
    return null;
  }

  return (
    <section id={section.name} className="section-block">
      <div className="container">
        <div className='relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 border border-primary/20 px-8 py-16 text-center md:p-20 animate-fade-in'>
          {/* 背景装饰 */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-0 w-64 h-64 bg-game-blue/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-game-green/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-game-orange/10 rounded-full blur-2xl"></div>
          </div>
          
          {/* 背景图案 */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[url('/imgs/masks/circle.svg')] bg-cover bg-center"></div>
          </div>
          
          <div className="relative z-10 mx-auto max-w-screen-md space-content">
            <h2 className="text-balance text-4xl font-bold md:text-6xl xl:text-7xl text-gradient-primary">
              {section.title}
            </h2>
            <p className="text-xl text-muted-foreground md:text-lg max-w-2xl mx-auto leading-relaxed">
              {section.description}
            </p>
            {section.buttons && (
              <div className="mt-12 flex flex-col justify-center gap-6 sm:flex-row">
                {section.buttons.map((item, idx) => (
                  <Button 
                    key={idx} 
                    variant={item.variant || "default"}
                    className={`btn-game ${idx === 0 
                      ? 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white border-0 shadow-lg' 
                      : 'bg-background text-foreground hover:bg-muted border-2 border-border dark:bg-card dark:border-border dark:text-foreground hover:border-primary/50'}`}
                  >
                    <Link
                      href={item.url || ""}
                      target={item.target}
                      className="flex items-center justify-center gap-2"
                    >
                      {item.title}
                      {item.icon && (
                        <Icon name={item.icon as string} className="size-5" />
                      )}
                    </Link>
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
