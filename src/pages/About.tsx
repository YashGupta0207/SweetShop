import React from 'react';
import { Heart, Award, Leaf, Users } from 'lucide-react';
import Layout from '@/components/layout/Layout';

const About: React.FC = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden py-20 md:py-32">
        <div className="candy-blob w-72 h-72 bg-candy-pink top-0 -right-20" />
        <div className="candy-blob w-64 h-64 bg-candy-mint bottom-0 left-10" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            Our <span className="text-primary">Sweet</span> Story
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            A family tradition of crafting joy, one sweet at a time
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                From Kitchen to Community
              </h2>
              <p className="text-muted-foreground">
                SweetShop began in 2024 with a simple dream: to share the joy of handcrafted
                confections with our community. What started as a small kitchen operation has
                grown into a beloved destination for sweet lovers everywhere.
              </p>
              <p className="text-muted-foreground">
                Every piece of candy, every chocolate truffle, and every traditional sweet is
                made with the same love and attention to detail that our founders brought to
                their very first batch.
              </p>
            </div>
            <div className="glass-card p-8 aspect-square flex items-center justify-center">
              <span className="text-9xl animate-float">🍬</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Heart,
                title: 'Made with Love',
                description: 'Every sweet is crafted with passion and care',
              },
              {
                icon: Award,
                title: 'Premium Quality',
                description: 'Only the finest ingredients make the cut',
              },
              {
                icon: Leaf,
                title: 'Naturally Good',
                description: 'No artificial colors or preservatives',
              },
              {
                icon: Users,
                title: 'Community First',
                description: 'Supporting local suppliers and artisans',
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="glass-card p-6 text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary mb-4">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Meet the Team
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-12">
            The passionate people behind every delicious creation
          </p>
          <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { name: 'Sarah Sweet', role: 'Founder & Head Confectioner', emoji: '👩‍🍳' },
              { name: 'Mike Caramel', role: 'Operations Manager', emoji: '👨‍💼' },
              { name: 'Luna Chocolate', role: 'Creative Director', emoji: '👩‍🎨' },
            ].map((member, index) => (
              <div
                key={member.name}
                className="glass-card p-6 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <span className="text-6xl mb-4 block">{member.emoji}</span>
                <h3 className="font-display font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
