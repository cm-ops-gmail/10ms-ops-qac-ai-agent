"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FolderOpen, HomeIcon, LoaderCircle } from "lucide-react";

const TOTAL_TIME = 10; // 10 seconds

export default function Home() {
  const [timerState, setTimerState] = useState<'idle' | 'running' | 'finished'>('idle');
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [isClient, setIsClient] = useState(false);

  // Get environment variables - these are replaced at build time
  const qacWebhookUrl = process.env.NEXT_PUBLIC_QAC_WEBHOOK_URL;
  const qacDriveUrl = process.env.NEXT_PUBLIC_QAC_DRIVE_URL;

  // Set client-side flag after hydration
  useEffect(() => {
    setIsClient(true);
  }, []);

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
    if (!isClient) return;
    
    try {
      if (qacWebhookUrl && qacWebhookUrl.trim() !== '') {
        window.open(qacWebhookUrl, '_blank', 'noopener,noreferrer');
        setTimerState('running');
        setTimeLeft(TOTAL_TIME);
      } else {
        console.error("QAC_WEBHOOK_URL is not defined or available.");
        alert("Configuration error: Webhook URL is not set. Please check your environment variables.");
      }
    } catch (error) {
      console.error("Error starting QAC process:", error);
      alert("An error occurred while starting the process. Please try again.");
    }
  };

  const handleOpenLink = (baseUrl: 'drive') => {
    if (!isClient) return;
    
    try {
      const url = baseUrl === 'drive' ? qacDriveUrl : '';
      if (url && url.trim() !== '') {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        console.error("URL is not defined.");
        alert("Configuration error: Drive URL is not set. Please check your environment variables.");
      }
    } catch (error) {
      console.error("Error opening link:", error);
      alert("An error occurred while opening the link. Please try again.");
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
            <h1 className="pb-6 text-6xl sm:text-12xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-blue-500 to-white text-transparent bg-clip-text whitespace-nowrap">
              QAC AI Agent
            </h1>
            <p className="mt-6 text-2xl md:text-3xl text-muted-foreground">
              Your Intelligent QA Assistant
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-y-6">
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 transform hover:scale-105 font-semibold py-6 px-12 rounded-xl min-w-[280px]"
                onClick={handleStartProcess}
                disabled={!qacWebhookUrl}
                suppressHydrationWarning
              >
                 {!qacWebhookUrl ? (
                  <span className="relative z-10 text-2xl font-bold tracking-wide">Loading...</span>
                ) : (
                  <span className="relative z-10 text-2xl font-bold tracking-wide">Start QAC Process</span>
                )}
                <div className="absolute inset-0 -top-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              </Button>
            </div>
          </div>
        );

      case 'running':
        return (
          <div className="w-full max-w-md text-center animate-fade-in">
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
            <p className="mt-2 text-muted-foreground whitespace-nowrap">
              Your QAC files have been processed and are ready for review.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              <Button 
                size="lg" 
                className="group w-full max-w-xs py-6 px-8 text-lg font-semibold" 
                onClick={() => handleOpenLink('drive')}
                disabled={!qacDriveUrl}
                suppressHydrationWarning
              >
                <FolderOpen className="mr-3 h-6 w-6 transition-transform group-hover:scale-110" />
                <span>Open QAC Results</span>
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

      <div className="z-10 flex flex-col items-center justify-center w-full max-w-lg p-8 md:p-12">
        {renderContent()}
      </div>
    </main>
  );
}