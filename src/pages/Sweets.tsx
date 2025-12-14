import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import SweetCard from '@/components/sweets/SweetCard';
import SearchBar from '@/components/sweets/SearchBar';
import CategoryFilter from '@/components/sweets/CategoryFilter';
import { mockSweets } from '@/data/mockData';
import { SweetCategory } from '@/types';

const Sweets: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  
  const categoryFromUrl = searchParams.get('category') as SweetCategory | null;
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryFromUrl);

  const handleCategoryChange = (category: string | null) => {
    setSelectedCategory(category);
    if (category) {
      setSearchParams({ category });
    } else {
      setSearchParams({});
    }
  };

  const filteredSweets = useMemo(() => {
    return mockSweets.filter((sweet) => {
      const matchesSearch =
        sweet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sweet.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || sweet.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Our Sweet Collection
          </h1>
          <p className="text-muted-foreground">
            Explore our handpicked selection of artisan confections
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-4 mb-8">
          <div className="max-w-md">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search sweets by name..."
            />
          </div>
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-6">
          Showing {filteredSweets.length} {filteredSweets.length === 1 ? 'result' : 'results'}
        </p>

        {/* Products Grid */}
        {filteredSweets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredSweets.map((sweet, index) => (
              <div
                key={sweet.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <SweetCard sweet={sweet} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">🍬</p>
            <h3 className="font-display text-xl font-semibold mb-2">No sweets found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Sweets;
