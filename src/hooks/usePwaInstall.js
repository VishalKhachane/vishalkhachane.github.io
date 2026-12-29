import { useState, useEffect, useCallback } from 'react';

let capturedPrompt = null;

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    capturedPrompt = e;
  });
}

/**
 * Hook to handle PWA installation via the browser's native beforeinstallprompt event,
 * with graceful fallbacks for iOS Safari and already-installed states.
 */
export const usePwaInstall = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(capturedPrompt);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    );
  });
  const [installNotice, setInstallNotice] = useState('');

  const isIos =
    typeof window !== 'undefined' &&
    /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      capturedPrompt = e;
      setDeferredPrompt(e);
    };

    const handleAppInstalled = () => {
      capturedPrompt = null;
      setDeferredPrompt(null);
      setIsInstalled(true);
      setInstallNotice('App installed successfully!');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const installApp = useCallback(async () => {
    const promptEvent = deferredPrompt || capturedPrompt;

    if (promptEvent) {
      promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (outcome === 'accepted') {
        capturedPrompt = null;
        setDeferredPrompt(null);
        setIsInstalled(true);
        setInstallNotice('Installing app...');
      }
      return outcome;
    }

    if (isInstalled) {
      setInstallNotice('App is already installed on your device.');
      return 'already-installed';
    }

    if (isIos) {
      setInstallNotice('Tap Share (↑) in Safari, then choose "Add to Home Screen".');
      return 'ios';
    }

    setInstallNotice('Use your browser menu (⋮ or address bar icon) to "Install app".');
    return 'manual';
  }, [deferredPrompt, isInstalled, isIos]);

  const clearNotice = useCallback(() => setInstallNotice(''), []);

  return {
    canInstallDirectly: Boolean(deferredPrompt || capturedPrompt),
    isInstalled,
    installApp,
    installNotice,
    clearNotice,
  };
};
