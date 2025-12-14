import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Shield, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';
import SweetCard from '@/components/sweets/SweetCard';
import { mockSweets, categories } from '@/data/mockData';

const Index: React.FC = () => {
  const featuredSweets = mockSweets.slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient">
        {/* Decorative Blobs */}
        <div className="candy-blob w-72 h-72 bg-candy-pink top-10 -left-20" />
        <div className="candy-blob w-96 h-96 bg-candy-mint bottom-0 right-0" />
        <div className="candy-blob w-64 h-64 bg-candy-yellow top-1/2 left-1/3" />

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-medium animate-fade-in">
              <Sparkles className="h-4 w-4" />
              Handcrafted with Love
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Discover the{' '}
              <span className="text-primary">Sweetest</span>
              {' '}Treats
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
              From artisan chocolates to traditional sweets, explore our handpicked collection of confectionery delights.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link to="/sweets">
                <Button size="lg" className="w-full sm:w-auto group">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Find your favorite treats organized by type
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/sweets?category=${category.id}`}
                className="glass-card p-6 text-center hover-lift group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform">
                  {category.icon}
                </span>
                <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
                Featured Sweets
              </h2>
              <p className="text-muted-foreground">
                Our most popular handcrafted confections
              </p>
            </div>
            <Link to="/sweets">
              <Button variant="outline" className="group">
                View All
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSweets.map((sweet, index) => (
              <div
                key={sweet.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <SweetCard sweet={sweet} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'Handcrafted',
                description: 'Each sweet is made with care using traditional recipes',
              },
              {
                icon: Truck,
                title: 'Fast Delivery',
                description: 'Free shipping on orders over $50',
              },
              {
                icon: Shield,
                title: 'Quality Assured',
                description: 'Premium ingredients with no artificial colors',
              },
              {
                icon: Heart,
                title: 'Made with Love',
                description: 'Family recipes passed down through generations',
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="text-center space-y-3 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-lg">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 hero-gradient relative overflow-hidden">
        <div className="candy-blob w-64 h-64 bg-candy-lavender top-0 right-0" />
        <div className="candy-blob w-48 h-48 bg-candy-peach bottom-0 left-10" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="glass-card p-8 md:p-12 text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Join Our Sweet Family
            </h2>
            <p className="text-muted-foreground mb-6">
              Sign up today and get 10% off your first order, plus exclusive access to new arrivals and special offers.
            </p>
            <Link to="/register">
              <Button size="lg">
                Create Account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
