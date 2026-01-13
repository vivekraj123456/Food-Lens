
import React, { useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

interface Props {
  onResult: (barcode: string) => void;
  onClose: () => void;
}

const BarcodeScanner: React.FC<Props> = ({ onResult, onClose }) => {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const containerId = "barcode-reader-container";

  useEffect(() => {
    scannerRef.current = new Html5Qrcode(containerId);
    
    const config = { fps: 10, qrbox: { width: 250, height: 150 } };

    scannerRef.current.start(
      { facingMode: "environment" },
      config,
      (decodedText) => {
        onResult(decodedText);
        stopScanner();
      },
      () => {
        // Ignored errors
      }
    ).catch(err => {
      console.error("Scanner failed to start", err);
    });

    return () => {
      stopScanner();
    };
  }, [onResult]);

  const stopScanner = () => {
    if (scannerRef.current && scannerRef.current.isScanning) {
      scannerRef.current.stop().then(() => {
        scannerRef.current?.clear();
      }).catch(err => console.error("Failed to stop scanner", err));
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="font-bold text-slate-800">Scan Barcode</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div id={containerId} className="w-full aspect-video bg-black"></div>
        <div className="p-6 text-center text-slate-500 text-sm">
          Point your camera at a product's barcode to search instantly.
        </div>
      </div>
    </div>
  );
};

export default BarcodeScanner;
