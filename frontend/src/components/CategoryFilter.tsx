import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

const categories = [
  { id: 'fruits', label: 'Fruits' },
  { id: 'vegetables', label: 'Vegetables' },
  { id: 'dairy', label: 'Dairy' },
  { id: 'meat', label: 'Meat & Seafood' },
  { id: 'bakery', label: 'Bakery' },
];

type CategoryFilterProps = {
  selectedCategories: string[];
  onChange: (categories: string[]) => void;
};

export default function CategoryFilter({ selectedCategories, onChange }: CategoryFilterProps) {
  const handleToggle = (categoryId: string) => {
    if (selectedCategories.includes(categoryId)) {
      onChange(selectedCategories.filter((id) => id !== categoryId));
    } else {
      onChange([...selectedCategories, categoryId]);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Categories</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center space-x-2">
            <Checkbox
              id={category.id}
              checked={selectedCategories.includes(category.id)}
              onCheckedChange={() => handleToggle(category.id)}
            />
            <Label htmlFor={category.id} className="cursor-pointer">
              {category.label}
            </Label>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
