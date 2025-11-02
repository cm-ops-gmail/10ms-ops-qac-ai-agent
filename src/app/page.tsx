"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlayCircle, FolderOpen, HomeIcon, LoaderCircle } from "lucide-react";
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
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">QAC AI Agent</h1>
            <p className="mt-4 text-lg text-muted-foreground">Your Intelligent QA Assistant</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-y-4">
              <Button
                size="lg"
                className="w-full max-w-xs shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 transform hover:scale-105"
                onClick={handleStartProcess}
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Start QAC Process
              </Button>
            </div>
          </div>
        );

      case 'running':
        return (
          <div className="w-full text-center animate-fade-in">
            <div className="flex items-center justify-center">
              <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
            </div>
            <h2 className="mt-6 text-3xl font-bold text-foreground">QAC in Progress...</h2>
            <p className="mt-2 text-muted-foreground">
              Please keep this page open. Your results will be available shortly.
            </p>
            <div className="mt-8 space-y-3">
              <Progress value={progress} className="h-2 bg-primary/10" />
              <div className="flex justify-between text-sm font-mono font-medium text-muted-foreground">
                <span>Time Remaining</span>
                <span>{formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
        );

      case 'finished':
        return (
          <div className="text-center animate-fade-in">
            <h2 className="text-3xl font-bold text-foreground">Process Complete</h2>
            <p className="mt-2 text-muted-foreground">
              Your QAC files have been processed and are ready for review.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <Button size="lg" className="w-full max-w-xs" onClick={() => handleOpenLink(QAC_DRIVE_URL)}>
                <FolderOpen className="mr-2 h-5 w-5" />
                Open QAC Results
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4 transition-colors duration-500 overflow-hidden">
        <div className="absolute inset-0 h-full w-full bg-background bg-[radial-gradient(#1f2e45_1px,transparent_1px)] [background-size:32px_32px]"></div>

        <div className="absolute top-6 left-6 text-left">
            <h1 className="text-lg font-bold text-foreground">10 Minute School</h1>
            <p className="text-sm text-muted-foreground">Content Operations</p>
        </div>
        <div className="absolute top-6 right-6">
            <Button
            variant="ghost"
            size="icon"
            onClick={resetState}
            className="text-muted-foreground hover:text-foreground hover:bg-card"
            >
            <HomeIcon className="h-5 w-5" />
            <span className="sr-only">Home</span>
            </Button>
        </div>

        <Card className="w-full max-w-lg bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl shadow-black/20 z-10">
            <CardContent className="p-8 md:p-12">
            {renderContent()}
            </CardContent>
        </Card>
    </main>
  );
}
