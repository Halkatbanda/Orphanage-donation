import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Package, Clock, CheckCircle, XCircle, Upload, Heart, Eye, Edit, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DonorDashboard = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddingDonation, setIsAddingDonation] = useState(false);
  const [newDonation, setNewDonation] = useState({
    title: "",
    category: "",
    description: "",
    quantity: "",
    condition: "",
    location: ""
  });

  // Mock data for donations
  const donations = [
    {
      id: 1,
      title: "Children's Books Collection",
      category: "Educational",
      quantity: 50,
      status: "approved",
      createdAt: "2024-01-15",
      views: 23,
      interested: 5
    },
    {
      id: 2,
      title: "Winter Clothes",
      category: "Clothing",
      quantity: 25,
      status: "pending",
      createdAt: "2024-01-20",
      views: 12,
      interested: 3
    },
    {
      id: 3,
      title: "Toys and Games",
      category: "Recreation",
      quantity: 15,
      status: "booked",
      createdAt: "2024-01-18",
      views: 31,
      interested: 8
    },
    {
      id: 4,
      title: "School Supplies",
      category: "Educational",
      quantity: 100,
      status: "rejected",
      createdAt: "2024-01-10",
      views: 8,
      interested: 1
    }
  ];

  const stats = {
    totalDonations: donations.length,
    approvedDonations: donations.filter(d => d.status === "approved").length,
    pendingDonations: donations.filter(d => d.status === "pending").length,
    bookedDonations: donations.filter(d => d.status === "booked").length
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved": return "bg-success/10 text-success border-success/20";
      case "pending": return "bg-accent/10 text-accent border-accent/20";
      case "booked": return "bg-orphanage/10 text-orphanage border-orphanage/20";
      case "rejected": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "approved": return <CheckCircle className="h-4 w-4" />;
      case "pending": return <Clock className="h-4 w-4" />;
      case "booked": return <Heart className="h-4 w-4" />;
      case "rejected": return <XCircle className="h-4 w-4" />;
      default: return <Package className="h-4 w-4" />;
    }
  };

  const handleAddDonation = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    toast({
      title: "Donation Added Successfully!",
      description: "Your donation has been submitted for admin approval.",
    });
    setIsAddingDonation(false);
    setNewDonation({
      title: "",
      category: "",
      description: "",
      quantity: "",
      condition: "",
      location: ""
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-donor/5 to-secondary/30">
      {/* Header */}
      <div className="bg-gradient-to-r from-donor to-donor/80 text-donor-foreground py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Donor Dashboard</h1>
              <p className="text-donor-foreground/80 mt-2">Welcome back! Manage your donations and track their impact.</p>
            </div>
            <Dialog open={isAddingDonation} onOpenChange={setIsAddingDonation}>
              <DialogTrigger asChild>
                <Button variant="secondary" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Donation
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Donation</DialogTitle>
                  <DialogDescription>
                    Fill in the details of your donation. It will be reviewed by our admin team.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddDonation} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Donation Title</Label>
                      <Input
                        id="title"
                        value={newDonation.title}
                        onChange={(e) => setNewDonation({...newDonation, title: e.target.value})}
                        placeholder="e.g., Children's Books"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select value={newDonation.category} onValueChange={(value) => setNewDonation({...newDonation, category: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Educational">Educational</SelectItem>
                          <SelectItem value="Clothing">Clothing</SelectItem>
                          <SelectItem value="Food">Food</SelectItem>
                          <SelectItem value="Recreation">Recreation</SelectItem>
                          <SelectItem value="Medical">Medical</SelectItem>
                          <SelectItem value="Electronics">Electronics</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        value={newDonation.quantity}
                        onChange={(e) => setNewDonation({...newDonation, quantity: e.target.value})}
                        placeholder="e.g., 50 books"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="condition">Condition</Label>
                      <Select value={newDonation.condition} onValueChange={(value) => setNewDonation({...newDonation, condition: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Item condition" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="New">New</SelectItem>
                          <SelectItem value="Like New">Like New</SelectItem>
                          <SelectItem value="Good">Good</SelectItem>
                          <SelectItem value="Fair">Fair</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newDonation.description}
                      onChange={(e) => setNewDonation({...newDonation, description: e.target.value})}
                      placeholder="Describe your donation items..."
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Pickup Location</Label>
                    <Input
                      id="location"
                      value={newDonation.location}
                      onChange={(e) => setNewDonation({...newDonation, location: e.target.value})}
                      placeholder="Where can items be collected?"
                      required
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="outline" onClick={() => setIsAddingDonation(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" className="bg-donor hover:bg-donor/90">
                      Submit Donation
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="donations">My Donations</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-card to-secondary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Donations</CardTitle>
                  <div className="text-2xl font-bold">{stats.totalDonations}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-success/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
                  <div className="text-2xl font-bold text-success">{stats.approvedDonations}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-accent/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
                  <div className="text-2xl font-bold text-accent">{stats.pendingDonations}</div>
                </CardHeader>
              </Card>
              <Card className="bg-gradient-to-br from-card to-orphanage/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Booked</CardTitle>
                  <div className="text-2xl font-bold text-orphanage">{stats.bookedDonations}</div>
                </CardHeader>
              </Card>
            </div>

            {/* Recent Donations */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Donations</CardTitle>
                <CardDescription>Your latest donation submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {donations.slice(0, 3).map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-donor/10 rounded-lg">
                          <Package className="h-5 w-5 text-donor" />
                        </div>
                        <div>
                          <h4 className="font-medium">{donation.title}</h4>
                          <p className="text-sm text-muted-foreground">{donation.category} • {donation.quantity} items</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={getStatusColor(donation.status)}>
                          {getStatusIcon(donation.status)}
                          {donation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Donations Tab */}
          <TabsContent value="donations" className="space-y-6">
            <div className="grid gap-6">
              {donations.map((donation) => (
                <Card key={donation.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {donation.title}
                          <Badge className={getStatusColor(donation.status)}>
                            {getStatusIcon(donation.status)}
                            {donation.status}
                          </Badge>
                        </CardTitle>
                        <CardDescription>{donation.category} • {donation.quantity} items</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Created: {new Date(donation.createdAt).toLocaleDateString()}</span>
                      <div className="flex gap-4">
                        <span>{donation.views} views</span>
                        <span>{donation.interested} interested</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Impact Summary</CardTitle>
                  <CardDescription>Your donation impact over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Views</span>
                      <span className="font-semibold">74</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Total Interest</span>
                      <span className="font-semibold">17</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Successful Donations</span>
                      <span className="font-semibold">3</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Lives Impacted</span>
                      <span className="font-semibold text-primary">150+</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Categories</CardTitle>
                  <CardDescription>Most requested donation types</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Educational</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full">
                          <div className="w-16 h-2 bg-primary rounded-full"></div>
                        </div>
                        <span className="text-sm">80%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Clothing</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full">
                          <div className="w-12 h-2 bg-donor rounded-full"></div>
                        </div>
                        <span className="text-sm">60%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Recreation</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full">
                          <div className="w-8 h-2 bg-accent rounded-full"></div>
                        </div>
                        <span className="text-sm">40%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DonorDashboard;