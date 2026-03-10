import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Package } from "lucide-react";
import EmptyState from "../components/EmptyState";
import LoadingState from "../components/LoadingState";
import { useGetAllProducts } from "../hooks/useQueries";

export default function StorefrontPage() {
  const { data: products, isLoading } = useGetAllProducts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 nexora-gradient opacity-10" />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Sell Digital Products
                <span className="block nexora-text-gradient">
                  Without Limits
                </span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Start selling your digital products today. No payment required,
                no credit card needed. Just create, upload, and share.
              </p>
              <div className="flex gap-4">
                <Button size="lg" asChild className="gap-2">
                  <a href="#products">
                    Browse Products
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="relative animate-fade-in">
              <img
                src="/assets/generated/nexora-hero.dim_1600x900.png"
                alt="Nexora Platform"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 px-4 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Available Products</h2>
            <p className="text-muted-foreground">
              Discover digital products from our sellers
            </p>
          </div>

          {isLoading ? (
            <LoadingState message="Loading products..." />
          ) : !products || products.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No Products Yet"
              description="Be the first to add a product to the storefront!"
            />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card
                  key={product.id.toString()}
                  className="flex flex-col hover:shadow-lg transition-shadow"
                >
                  {product.photo && (
                    <div className="aspect-video overflow-hidden rounded-t-lg">
                      <img
                        src={product.photo.getDirectURL()}
                        alt={product.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="line-clamp-1">
                      {product.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {product.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    {product.price ? (
                      <Badge
                        variant="secondary"
                        className="text-lg font-semibold"
                      >
                        ${(Number(product.price) / 100).toFixed(2)}
                      </Badge>
                    ) : (
                      <Badge variant="outline">Free</Badge>
                    )}
                  </CardContent>
                  <CardFooter>
                    <Button asChild className="w-full">
                      <Link
                        to="/product/$productId"
                        params={{ productId: product.id.toString() }}
                      >
                        View Details
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
