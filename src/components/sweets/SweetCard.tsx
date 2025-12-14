import React from 'react';
import { ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sweet } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface SweetCardProps {
  sweet: Sweet;
  onViewDetails?: (sweet: Sweet) => void;
}

const SweetCard: React.FC<SweetCardProps> = ({ sweet, onViewDetails }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(sweet);
    toast({
      title: 'Added to cart!',
      description: `${sweet.name} has been added to your cart.`,
    });
  };

  const categoryColors: Record<string, string> = {
    chocolate: 'bg-candy-peach/20 text-candy-peach',
    candy: 'bg-candy-pink/20 text-candy-pink',
    gummy: 'bg-candy-mint/20 text-candy-mint',
    lollipop: 'bg-candy-lavender/20 text-candy-lavender',
    traditional: 'bg-candy-yellow/20 text-candy-yellow',
    seasonal: 'bg-primary/20 text-primary',
  };

  return (
    <div className="group glass-card overflow-hidden hover-lift">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={sweet.image}
          alt={sweet.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Quick Actions */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Button
            size="sm"
            className="flex-1"
            onClick={handleAddToCart}
            disabled={!sweet.isAvailable || sweet.stock === 0}
          >
            <ShoppingCart className="h-4 w-4 mr-1" />
            Add
          </Button>
          {onViewDetails && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onViewDetails(sweet)}
            >
              <Eye className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Stock Badge */}
        {sweet.stock <= 10 && sweet.stock > 0 && (
          <span className="absolute top-3 right-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded-full">
            Only {sweet.stock} left!
          </span>
        )}
        {sweet.stock === 0 && (
          <span className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-medium px-2 py-1 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span
              className={cn(
                'text-xs font-medium px-2 py-0.5 rounded-full capitalize',
                categoryColors[sweet.category] || 'bg-muted text-muted-foreground'
              )}
            >
              {sweet.category}
            </span>
          </div>
        </div>
        
        <div>
          <h3 className="font-display font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {sweet.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
            {sweet.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <span className="font-display text-lg font-bold text-primary">
            ${sweet.price.toFixed(2)}
          </span>
          <span className="text-xs text-muted-foreground">
            {sweet.stock} in stock
          </span>
        </div>
      </div>
    </div>
  );
};

export default SweetCard;
