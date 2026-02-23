import { useState } from "react";
import { getMeFn } from "@/server/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // In a real app the token would come from a store/cookie.
  // For now we read it from sessionStorage (set after sign-in).
  async function fetchProfile() {
    setError("");
    setLoading(true);

    try {
      const token = sessionStorage.getItem("accessToken");

      if (!token) {
        setError("No access token found. Please sign in first.");
        return;
      }

      const data = await getMeFn({ data: { token } });
      setProfile(data);
    } catch (err) {
      setError(err?.message || "Failed to fetch profile.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Dashboard</CardTitle>
          <CardDescription>Your authenticated profile via /auth/me</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {profile ? (
            <div className="space-y-2">
              <div className="flex items-center gap-4">
                <img
                  src={profile.image}
                  alt={profile.username}
                  className="w-16 h-16 rounded-full border"
                />
                <div>
                  <p className="font-semibold text-lg">
                    {profile.firstName} {profile.lastName}
                  </p>
                  <p className="text-muted-foreground text-sm">{profile.email}</p>
                </div>
              </div>
              <div className="text-sm space-y-1 pt-2">
                <p>
                  <span className="font-medium">Username:</span> {profile.username}
                </p>
                <p>
                  <span className="font-medium">Gender:</span> {profile.gender}
                </p>
                <p>
                  <span className="font-medium">ID:</span> {profile.id}
                </p>
              </div>
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={() => setProfile(null)}
              >
                Clear
              </Button>
            </div>
          ) : (
            <div className="space-y-3">
              {error && (
                <p role="alert" className="text-destructive text-sm">
                  {error}
                </p>
              )}
              <Button className="w-full" onClick={fetchProfile} disabled={loading}>
                {loading ? "Fetching..." : "Fetch My Profile"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
