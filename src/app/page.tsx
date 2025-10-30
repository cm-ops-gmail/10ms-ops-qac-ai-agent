
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlayCircle, FolderOpen, HomeIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const QAC_WEBHOOK_URL = process.env.NEXT_PUBLIC_QAC_WEBHOOK_URL || '';
const QAC_DRIVE_URL = process.env.NEXT_PUBLIC_QAC_DRIVE_URL || '';

const TOTAL_TIME = 10; // 10 seconds

export default function Home() {
  const [timerState, setTimerState] = useState<'idle' | 'running' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  useEffect(() => {
    if (timerState !== 'running') return;

    if (timeLeft <= 0) {
      setTimerState('finished');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timerState, timeLeft]);

  const handleStartProcess = () => {
    if (QAC_WEBHOOK_URL) {
      window.open(QAC_WEBHOOK_URL, '_blank', 'noopener,noreferrer');
      setTimerState('running');
      setTimeLeft(TOTAL_TIME);
    } else {
      console.error("QAC_WEBHOOK_URL is not defined in your environment variables.");
      // Optionally, show an error to the user
    }
  };

  const handleOpenLink = (url: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      console.error("URL is not defined.");
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
  };

  const progress = ((TOTAL_TIME - timeLeft) / TOTAL_TIME) * 100;
  
  const resetState = () => {
    setTimerState('idle');
    setTimeLeft(TOTAL_TIME);
  }

  const renderContent = () => {
    switch (timerState) {
      case 'idle':
        return (
          <Card className="w-full max-w-md animate-fade-in border-0 bg-transparent shadow-none">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">TextGuard</CardTitle>
              <CardDescription className="pt-2 text-lg">
                Your Last Step in Quality Assurance
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 pt-6">
                <Button
                  size="lg"
                  className="w-full shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:scale-105"
                  onClick={handleStartProcess}
                >
                  <PlayCircle className="mr-2 h-5 w-5" />
                  Start QAC Process
                </Button>
            </CardContent>
          </Card>
        );

      case 'running':
        return (
          <Card className="w-full max-w-md animate-fade-in border-0 bg-transparent shadow-none">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-primary">QAC in Progress...</CardTitle>
              <CardDescription className="pt-2">
                Please keep this page open. Your results will be available shortly.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
              <div className="space-y-3">
                <Progress value={progress} className="h-3" />
                <div className="flex justify-between text-sm font-mono font-semibold text-muted-foreground">
                  <span>Time Remaining</span>
                  <span>{formatTime(timeLeft)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 'finished':
        return (
          <Card className="w-full max-w-md animate-fade-in border-0 bg-transparent shadow-none">
            <CardHeader className="text-center">
               <CardTitle className="text-3xl font-bold text-primary">Process Complete</CardTitle>
              <CardDescription className="pt-2">
                Your QAC files have been processed and are ready for review.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4 pt-6">
              <Button size="lg" className="w-full" onClick={() => handleOpenLink(QAC_DRIVE_URL)}>
                <FolderOpen className="mr-2 h-5 w-5" />
                Open QAC Results
              </Button>
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-background p-4 transition-colors duration-500">
      <div className="absolute top-6 left-6 text-left">
        <h1 className="text-lg font-bold text-foreground">10 Minute School</h1>
        <p className="text-sm text-muted-foreground">Content Operations</p>
      </div>
      <div className="absolute top-6 right-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={resetState}
        >
          <HomeIcon className="h-5 w-5" />
          <span className="sr-only">Home</span>
        </Button>
      </div>
      <div className="flex w-full items-center justify-center">
        {renderContent()}
      </div>
    </main>
  );
}
