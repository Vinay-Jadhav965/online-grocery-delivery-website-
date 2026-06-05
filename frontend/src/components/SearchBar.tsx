import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { useSearchProducts } from '../hooks/useQueries';
import { Card } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { data: suggestions = [] } = useSearchProducts(localValue);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(localValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [localValue, onChange]);

  const handleSelectSuggestion = (productId: string) => {
    setShowSuggestions(false);
    navigate({ to: '/products/$productId', params: { productId } });
  };

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search products..."
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          className="pl-10"
        />
      </div>

      {showSuggestions && localValue && suggestions.length > 0 && (
        <Card className="absolute z-10 w-full mt-2 p-2 max-h-64 overflow-y-auto">
          {suggestions.slice(0, 5).map((product) => (
            <button
              key={product.id}
              className="w-full text-left px-3 py-2 hover:bg-muted rounded-md transition-colors"
              onClick={() => handleSelectSuggestion(product.id)}
            >
              <div className="font-medium">{product.name}</div>
              <div className="text-sm text-muted-foreground">{product.category}</div>
            </button>
          ))}
        </Card>
      )}
    </div>
  );
}
