import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus } from 'lucide-react';
import { useSaveCallerUserProfile, useGetCallerUserProfile } from '../hooks/useUserProfile';
import { toast } from 'sonner';

type AddressFormProps = {
  addresses: string[];
  selectedAddress: string;
  onSelectAddress: (address: string) => void;
};

export default function AddressForm({ addresses, selectedAddress, onSelectAddress }: AddressFormProps) {
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [newAddress, setNewAddress] = useState('');
  const { data: userProfile } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();

  const handleAddAddress = async () => {
    if (!newAddress.trim()) {
      toast.error('Please enter an address');
      return;
    }

    if (!userProfile) {
      toast.error('Profile not found');
      return;
    }

    try {
      await saveProfile.mutateAsync({
        ...userProfile,
        addresses: [...userProfile.addresses, newAddress.trim()],
      });
      toast.success('Address added successfully');
      setNewAddress('');
      setIsAddingNew(false);
      onSelectAddress(newAddress.trim());
    } catch (error) {
      toast.error('Failed to add address');
      console.error(error);
    }
  };

  if (addresses.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-muted-foreground">No saved addresses. Add one to continue.</p>
        <div className="space-y-3">
          <Input
            placeholder="Enter your delivery address"
            value={newAddress}
            onChange={(e) => setNewAddress(e.target.value)}
          />
          <Button onClick={handleAddAddress} disabled={saveProfile.isPending}>
            {saveProfile.isPending ? 'Adding...' : 'Add Address'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <RadioGroup value={selectedAddress} onValueChange={onSelectAddress}>
        {addresses.map((address, index) => (
          <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg">
            <RadioGroupItem value={address} id={`address-${index}`} />
            <Label htmlFor={`address-${index}`} className="flex-1 cursor-pointer">
              {address}
            </Label>
          </div>
        ))}
      </RadioGroup>

      <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
        <DialogTrigger asChild>
          <Button variant="outline" className="w-full gap-2">
            <Plus className="h-4 w-4" />
            Add New Address
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Address</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Enter your delivery address"
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
            />
            <Button onClick={handleAddAddress} disabled={saveProfile.isPending} className="w-full">
              {saveProfile.isPending ? 'Adding...' : 'Add Address'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
