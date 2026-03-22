'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { getAnalysisHistory } from '@/lib/user-storage';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SeverityTracker } from './severity-tracker';
import { TrendingUp, Calendar, FileText, User, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';

export function UserDashboard() {
  const { user, signOut, isLoading } = useAuth();
  const router = useRouter();
  const [analyses, setAnalyses] = useState<any[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth');
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user?.id) {
      const history = getAnalysisHistory(user.id);
      setAnalyses(history);
      setIsLoadingHistory(false);
    }
  }, [user?.id]);

  const handleSignOut = () => {
    signOut();
    router.push('/');
  };

  if (isLoading || isLoadingHistory || !user) {
    return (
      <div className="text-center py-12">
        <div className="w-12 h-12 rounded-full border-4 border-border border-t-primary animate-spin mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  const latestAnalysis = analyses[0];

  return (
    <div className="space-y-8">
      {/* Header with User Info */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">Track your skin health journey and get personalized recommendations</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/recommendations">
              View Recommendations
            </Link>
          </Button>
          <Button onClick={handleSignOut} variant="outline" className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Analyses Completed</p>
          <p className="text-3xl font-bold text-primary">{analyses.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Skin Type</p>
          <p className="text-2xl font-bold capitalize">{user.skinType}</p>
        </Card>
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Latest Health Score</p>
              <p className="text-3xl font-bold text-primary">
                {latestAnalysis?.healthScore || 'N/A'}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500 opacity-20" />
          </div>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-2">Main Concerns</p>
          <p className="text-lg font-bold">{user.skinConcerns?.length || 0} identified</p>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="progress" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="progress">Progress</TabsTrigger>
          <TabsTrigger value="history">Analysis History</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6">
          {/* Severity Tracker */}
          <SeverityTracker history={analyses} />

          {latestAnalysis && (
            <>
              {/* Latest Analysis Card */}
              <Card className="p-6 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Latest Analysis Details</h3>
                    <p className="text-sm text-muted-foreground">
                      {new Date(latestAnalysis.date).toLocaleDateString()}
                    </p>
                  </div>
                  <Button asChild>
                    <Link href="/analyze">New Analysis</Link>
                  </Button>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Detected Conditions</p>
                    <div className="flex flex-wrap gap-1">
                      {latestAnalysis.conditions.map((cond: string, idx: number) => (
                        <span key={idx} className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
                          {cond}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Confidence Score</p>
                    <div className="flex items-end gap-2">
                      <p className="text-2xl font-bold">{Math.round(latestAnalysis.confidence * 100)}%</p>
                      <span className="text-sm text-muted-foreground">analysis accuracy</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Quick Actions */}
              <Card className="p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="grid md:grid-cols-3 gap-3">
                  <Button asChild className="w-full">
                    <Link href="/recommendations">View Recommendations</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/dermatologists">Find Dermatologist</Link>
                  </Button>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/analyze">New Analysis</Link>
                  </Button>
                </div>
              </Card>
            </>
          )}

          {analyses.length === 0 && (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-4">No analyses yet. Start your first skin analysis!</p>
              <Button asChild>
                <Link href="/analyze">Start Analysis</Link>
              </Button>
            </Card>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          {analyses.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground mb-4">No analysis history yet.</p>
              <Button asChild>
                <Link href="/analyze">Start Your First Analysis</Link>
              </Button>
            </Card>
          ) : (
            analyses.map((analysis) => (
              <Card key={analysis.id} className="p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <h4 className="font-semibold">{new Date(analysis.date).toLocaleDateString()}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground">Health Score: {analysis.healthScore} | Severity: {analysis.severity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{analysis.healthScore}</p>
                    <p className="text-xs text-muted-foreground">Score</p>
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap gap-2">
                  {analysis.conditions.map((cond: string, idx: number) => (
                    <span key={idx} className="text-xs bg-orange-50 text-orange-900 px-2 py-1 rounded border border-orange-200">
                      {cond}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-muted-foreground">
                  Confidence: {Math.round(analysis.confidence * 100)}%
                </p>
              </Card>
            ))
          )}
        </TabsContent>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <User className="w-5 h-5" />
              Personal Information
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Full Name</label>
                <p className="text-lg font-medium">{user.name}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Email Address</label>
                <p className="text-lg font-medium">{user.email}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Skin Type</label>
                <p className="text-lg font-medium capitalize">{user.skinType}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Skin Concerns</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {user.skinConcerns?.map((concern: string, idx: number) => (
                    <span key={idx} className="px-2 py-1 bg-primary/20 text-primary text-xs font-semibold rounded">
                      {concern}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Known Allergies</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {user.allergies && user.allergies.length > 0 ? (
                    user.allergies.map((allergy: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-orange-50 text-orange-900 text-xs font-semibold rounded border border-orange-200">
                        {allergy}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">No known allergies</p>
                  )}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold mb-4">Skin Care Preferences</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Budget Range</label>
                <p className="text-lg font-medium">{user.budget || 'Not specified'}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Preferred Product Types</label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {user.preferredProductTypes && user.preferredProductTypes.length > 0 ? (
                    user.preferredProductTypes.map((type: string, idx: number) => (
                      <span key={idx} className="px-2 py-1 bg-secondary/20 text-secondary text-xs font-semibold rounded">
                        {type}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">All types</p>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
