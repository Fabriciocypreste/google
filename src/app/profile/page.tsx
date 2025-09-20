import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { User, Film, Clock, CreditCard } from "lucide-react";

export default function ProfilePage() {
  // Mock user data - in a real app, this would come from an auth context
  const user = {
    name: "Guest User",
    email: "guest@streamview.com",
    avatarUrl: "https://picsum.photos/seed/avatar/200",
  };

  const viewingHistory = [
    { id: '1', title: 'Cosmic Odyssey', watchedAt: '2 days ago' },
    { id: '2', title: 'The Silent Thief', watchedAt: '3 days ago' },
    { id: '5', title: 'The Glitch', watchedAt: '1 week ago' },
  ];

  return (
    <div className="container py-8 md:py-12">
      <div className="flex items-center gap-6 mb-8 md:mb-12">
        <Avatar className="w-20 h-20 md:w-28 md:h-28 border-2 border-primary">
          <AvatarImage src={user.avatarUrl} alt={user.name} />
          <AvatarFallback>
            <User className="w-10 h-10" />
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">{user.name}</h1>
          <p className="text-muted-foreground">{user.email}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary" /> Viewing History</CardTitle>
              <CardDescription>Content you've recently watched.</CardDescription>
            </CardHeader>
            <CardContent>
                {viewingHistory.length > 0 ? (
                    <ul className="space-y-4">
                        {viewingHistory.map(item => (
                            <li key={item.id} className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-muted-foreground">{item.watchedAt}</p>
                                </div>
                                <Button variant="outline" size="sm">Watch Again</Button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground">No viewing history yet.</p>
                )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><CreditCard className="w-5 h-5 text-primary" /> Subscription</CardTitle>
                <CardDescription>Manage your subscription details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="font-semibold">Plan:</span>
                    <span>Premium</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="font-semibold">Status:</span>
                    <span className="text-green-400">Active</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="font-semibold">Renews on:</span>
                    <span>July 30, 2024</span>
                </div>
                <Separator className="my-2"/>
                <Button className="w-full">Manage Subscription</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
