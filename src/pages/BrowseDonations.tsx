import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Filter, MapPin, Calendar, Package, Heart, Eye, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const BrowseDonations = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  // Mock data for available donations
  const donations = [
    {
      id: 1,
      title: "Children's Books Collection",
      description: "A wonderful collection of educational books for children ages 5-12. Includes storybooks, activity books, and educational materials.",
      category: "Educational",
      quantity: 50,
      condition: "Like New",
      location: "Downtown Community Center",
      donor: "Sarah Johnson",
      createdAt: "2024-01-15",
      status: "approved",
      views: 23,
      interested: 5,
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Winter Clothes Bundle",
      description: "Warm winter clothing including jackets, sweaters, gloves, and hats for children and teenagers.",
      category: "Clothing",
      quantity: 25,
      condition: "Good",
      location: "North District",
      donor: "Mike Chen",
      createdAt: "2024-01-18",
      status: "approved",
      views: 31,
      interested: 8,
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Educational Toys & Games",
      description: "Various educational toys, puzzles, and board games to help children learn while having fun.",
      category: "Recreation",
      quantity: 15,
      condition: "New",
      location: "West Side",
      donor: "Emma Davis",
      createdAt: "2024-01-20",
      status: "approved",
      views: 42,
      interested: 12,
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "School Supplies Package",
      description: "Complete school supplies including notebooks, pens, pencils, erasers, and rulers for students.",
      category: "Educational",
      quantity: 100,
      condition: "New",
      location: "East Community Hub",
      donor: "David Wilson",
      createdAt: "2024-01-22",
      status: "approved",
      views: 18,
      interested: 6,
      image: "/placeholder.svg"
    },
    {
      id: 5,
      title: "Sports Equipment",
      description: "Soccer balls, basketballs, jump ropes, and other sports equipment for outdoor activities.",
      category: "Recreation",
      quantity: 20,
      condition: "Good",
      location: "Central Park Area",
      donor: "Lisa Anderson",
      createdAt: "2024-01-25",
      status: "approved",
      views: 35,
      interested: 9,
      image: "/placeholder.svg"
    }
  ];

  const filteredDonations = donations.filter(donation => {
    const matchesSearch = donation.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         donation.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || donation.category === selectedCategory;
    const matchesStatus = !selectedStatus || donation.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = ["Educational", "Clothing", "Food", "Recreation", "Medical", "Electronics"];

  const handleBookDonation = (donationId: number, donationTitle: string) => {
    toast({
      title: "Booking Request Sent!",
      description: `Your booking request for "${donationTitle}" has been sent to the donor.`,
    });
  };

  const handleViewDetails = (donationId: number) => {
    navigate(`/donation/${donationId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-orphanage/5 to-secondary/30">
      {/* Header */}
      <div className="bg-gradient-to-r from-orphanage to-orphanage/80 text-orphanage-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Browse Available Donations</h1>
            <p className="text-xl text-orphanage-foreground/80 max-w-3xl mx-auto">
              Discover donations from generous community members and book items that your orphanage needs.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search donations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
  value={selectedCategory}
  onChange={(e) => setSelectedCategory(e.target.value)}
  className="w-full md:w-48 border rounded px-2 py-1"
>
  <option value="">All Categories</option>
  {categories.map((category) => (
    <option key={category} value={category}>
      {category}
    </option>
  ))}
</select>

          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            More Filters
          </Button>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredDonations.length} donation{filteredDonations.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Donations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonations.map((donation) => (
            <Card key={donation.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                <Package className="h-12 w-12 text-muted-foreground" />
              </div>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary">{donation.category}</Badge>
                  <Badge className="bg-success/10 text-success border-success/20">
                    Available
                  </Badge>
                </div>
                <CardTitle className="text-lg">{donation.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {donation.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Quantity:</span>
                  <span className="font-medium">{donation.quantity} items</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Condition:</span>
                  <span className="font-medium">{donation.condition}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{donation.location}</span>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>by {donation.donor}</span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{donation.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span>{donation.interested}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(donation.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => handleViewDetails(donation.id)}
                  >
                    View Details
                  </Button>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button size="sm" className="flex-1 bg-orphanage hover:bg-orphanage/90">
                        Book Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Book Donation</DialogTitle>
                        <DialogDescription>
                          Send a booking request for "{donation.title}" to the donor.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <h4 className="font-medium mb-2">{donation.title}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{donation.description}</p>
                          <div className="text-sm">
                            <span className="font-medium">Location:</span> {donation.location}
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button 
                            onClick={() => handleBookDonation(donation.id, donation.title)}
                            className="bg-orphanage hover:bg-orphanage/90"
                          >
                            Confirm Booking
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDonations.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No donations found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or check back later for new donations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseDonations;