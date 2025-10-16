"use client";

import { Check, Loader } from "lucide-react";
import { PricingItem, Pricing as PricingType } from "@/types/blocks/pricing";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Icon from "@/components/icon";
import { Label } from "@/components/ui/label";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "sonner";
import { useAppContext } from "@/contexts/app";

export default function Pricing({ pricing }: { pricing: PricingType }) {
  if (pricing.disabled) {
    return null;
  }

  const { user, setShowSignModal } = useAppContext();

  const [group, setGroup] = useState(pricing.groups?.[0]?.name);
  const [isLoading, setIsLoading] = useState(false);
  const [productId, setProductId] = useState<string | null>(null);

  const handleCheckout = async (item: PricingItem, cn_pay: boolean = false) => {
    try {
      if (!user) {
        setShowSignModal(true);
        return;
      }

      const params = {
        product_id: item.product_id,
        product_name: item.product_name,
        credits: item.credits,
        interval: item.interval,
        amount: cn_pay ? item.cn_amount : item.amount,
        currency: cn_pay ? "cny" : item.currency,
        valid_months: item.valid_months,
      };

      setIsLoading(true);
      setProductId(item.product_id);

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(params),
      });

      if (response.status === 401) {
        setIsLoading(false);
        setProductId(null);

        setShowSignModal(true);
        return;
      }

      const { code, message, data } = await response.json();
      if (code !== 0) {
        toast.error(message);
        return;
      }

      const { public_key, session_id } = data;

      const stripe = await loadStripe(public_key);
      if (!stripe) {
        toast.error("checkout failed");
        return;
      }

      const result = await stripe.redirectToCheckout({
        sessionId: session_id,
      });

      if (result.error) {
        toast.error(result.error.message);
      }
    } catch (e) {
      console.log("checkout failed: ", e);

      toast.error("checkout failed");
    } finally {
      setIsLoading(false);
      setProductId(null);
    }
  };

  useEffect(() => {
    if (pricing.items) {
      setGroup(pricing.items[0].group);
      setProductId(pricing.items[0].product_id);
      setIsLoading(false);
    }
  }, [pricing.items]);

  return (
    <section id={pricing.name} className="section-block">
      <div className="container">
        {/* 标题区域 */}
        <div className="mx-auto mb-16 text-center space-content animate-fade-in">
          <h2 className="text-4xl font-bold lg:text-5xl xl:text-6xl text-gradient-primary">
            {pricing.title}
          </h2>
          <p className="text-xl text-muted-foreground lg:text-lg max-w-3xl mx-auto leading-relaxed">
            {pricing.description}
          </p>
        </div>
        
        {/* 分组选择器 */}
        <div className="flex flex-col items-center gap-2">
          {pricing.groups && pricing.groups.length > 0 && (
            <div className="flex h-14 mb-16 items-center rounded-xl bg-muted p-1.5 text-lg shadow-sm">
              <RadioGroup
                value={group}
                className={`h-full grid-cols-${pricing.groups.length}`}
                onValueChange={(value) => {
                  setGroup(value);
                }}
              >
                {pricing.groups.map((item, i) => {
                  return (
                    <div
                      key={i}
                      className='h-full rounded-lg transition-all duration-300 has-[button[data-state="checked"]]:bg-white dark:has-[button[data-state="checked"]]:bg-card'
                    >
                      <RadioGroupItem
                        value={item.name || ""}
                        id={item.name}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={item.name}
                        className="flex h-full cursor-pointer items-center justify-center px-8 font-semibold text-muted-foreground peer-data-[state=checked]:text-primary transition-colors duration-300"
                      >
                        {item.title}
                        {item.label && (
                          <Badge
                            variant="outline"
                            className="border-primary bg-primary px-2 ml-2 text-primary-foreground text-xs"
                          >
                            {item.label}
                          </Badge>
                        )}
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            </div>
          )}
          
          {/* 价格卡片网格 */}
          <div
            className={`md:min-w-96 mt-0 grid gap-8 md:grid-cols-${
              pricing.items?.filter(
                (item) => !item.group || item.group === group
              )?.length
            }`}
          >
            {pricing.items?.map((item, index) => {
              if (item.group && item.group !== group) {
                return null;
              }

              return (
                <div
                  key={index}
                  className={`card-modern p-8 relative group transition-all duration-500 animate-fade-in ${
                    item.is_featured
                      ? "border-2 border-primary shadow-xl scale-105"
                      : "hover:border-primary/30"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* 特色标签 */}
                  {item.is_featured && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 text-sm font-bold">
                        ⭐ 推荐
                      </Badge>
                    </div>
                  )}
                  
                  <div className="flex h-full flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                        {item.title && (
                          <h3 className="text-2xl font-bold text-foreground">
                            {item.title}
                          </h3>
                        )}
                        <div className="flex-1"></div>
                        {item.label && (
                          <Badge
                            variant="outline"
                            className="border-primary bg-primary/10 text-primary px-3 py-1 font-semibold"
                          >
                            {item.label}
                          </Badge>
                        )}
                      </div>
                      
                      {/* 价格显示 */}
                      <div className="flex items-end gap-3 mb-6">
                        {item.original_price && (
                          <span className="text-xl text-muted-foreground font-semibold line-through">
                            {item.original_price}
                          </span>
                        )}
                        {item.price && (
                          <span className="text-6xl font-bold text-gradient-primary">
                            {item.price}
                          </span>
                        )}
                        {item.unit && (
                          <span className="block font-semibold text-muted-foreground text-lg">
                            {item.unit}
                          </span>
                        )}
                      </div>
                      
                      {item.description && (
                        <p className="text-muted-foreground text-base leading-relaxed mb-6">
                          {item.description}
                        </p>
                      )}
                      
                      {item.features_title && (
                        <p className="mb-4 mt-8 font-semibold text-lg text-foreground">
                          {item.features_title}
                        </p>
                      )}
                      
                      {item.features && (
                        <ul className="flex flex-col gap-4">
                          {item.features.map((feature, fi) => {
                            return (
                              <li className="flex gap-3 items-start" key={`feature-${fi}`}>
                                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-game-green/20 flex items-center justify-center mt-0.5">
                                  <Check className="size-3 text-game-green" />
                                </div>
                                <span className="text-muted-foreground leading-relaxed">{feature}</span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                    
                    {/* 操作按钮区域 */}
                    <div className="flex flex-col gap-4">
                      {item.cn_amount && item.cn_amount > 0 ? (
                        <div className="flex items-center gap-x-3 mt-4 p-4 bg-muted/50 rounded-lg">
                          <span className="text-sm font-medium">人民币支付 👉</span>
                          <div
                            className="inline-block p-2 hover:cursor-pointer hover:bg-background rounded-lg transition-colors duration-300"
                            onClick={() => {
                              if (isLoading) {
                                return;
                              }
                              handleCheckout(item, true);
                            }}
                          >
                            <img
                              src="/imgs/cnpay.png"
                              alt="cnpay"
                              className="w-24 h-12 rounded-lg"
                            />
                          </div>
                        </div>
                      ) : null}
                      
                      {item.button && (
                        <Button
                          className={`w-full btn-game flex items-center justify-center gap-2 font-semibold h-14 text-lg ${
                            item.is_featured 
                              ? 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white border-0 shadow-lg' 
                              : 'bg-background text-foreground hover:bg-muted border-2 border-border dark:bg-card dark:border-border dark:text-foreground hover:border-primary/50'
                          }`}
                          disabled={isLoading}
                          onClick={() => {
                            if (isLoading) {
                              return;
                            }
                            handleCheckout(item);
                          }}
                        >
                          {(!isLoading ||
                            (isLoading && productId !== item.product_id)) && (
                            <p>{item.button.title}</p>
                          )}

                          {isLoading && productId === item.product_id && (
                            <p>{item.button.title}</p>
                          )}
                          {isLoading && productId === item.product_id && (
                            <Loader className="mr-2 h-4 w-4 animate-spin" />
                          )}
                          {item.button.icon && (
                            <Icon name={item.button.icon} className="size-5" />
                          )}
                        </Button>
                      )}
                      
                      {item.tip && (
                        <p className="text-muted-foreground text-sm mt-3 text-center p-3 bg-muted/30 rounded-lg">
                          💡 {item.tip}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
