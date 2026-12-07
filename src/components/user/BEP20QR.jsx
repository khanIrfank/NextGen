import React, { useState, useEffect } from "react";
import { QRCodeSVG } from "qrcode.react";
import { getQrLink } from "../../redux/qrSlice";
import { useSelector, useDispatch } from "react-redux";
import { Copy, Download, CheckCircle, QrCode, Wallet } from "lucide-react";

const BEP20QR = () => {
  const dispatch = useDispatch();
  const { qr } = useSelector((state) => state.qr);
  const [size, setSize] = useState(200);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    dispatch(getQrLink());
  }, [dispatch]);

  const handleCopyAddress = async () => {
    if (qr?.BEB20) {
      await navigator.clipboard.writeText(qr.BEB20);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadQR = () => {
    const svg = document.querySelector(".qr-code-svg svg");
    if (svg) {
      setDownloading(true);
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const img = new Image();
      
      img.onload = () => {
        ctx.drawImage(img, 0, 0);
        const link = document.createElement("a");
        link.download = `bep20-wallet-${qr?.BEB20?.substring(0, 8)}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        setDownloading(false);
      };
      
      img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
    }
  };

  const formatAddress = (address) => {
    if (!address) return "";
    return `${address.substring(0, 8)}...${address.substring(address.length - 6)}`;
  };

  if (!qr?.BEB20) {
    return (
      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-navy border border-border-subtle">
        <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
          <QrCode className="w-6 h-6 text-primary animate-pulse" />
        </div>
        <p className="text-sm text-muted">Loading QR code...</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-navy border border-border-subtle shadow-xl overflow-hidden backdrop-blur-md">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-subtle bg-abyss">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-primary/10 rounded-xl border border-primary/20">
            <Wallet className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink">BEP-20 Wallet</h3>
            <p className="text-[10px] text-muted font-medium">USDT (BEP-20) Deposit Address</p>
          </div>
        </div>
      </div>

      {/* QR Code Section */}
      <div className="p-5 flex flex-col items-center">
        <div className="qr-code-svg p-4 bg-white rounded-2xl shadow-xl border border-border-subtle">
          <QRCodeSVG
            value={qr?.BEB20}
            size={size}
            level="H"
            includeMargin={true}
          />
        </div>

        {/* Address Section */}
        <div className="mt-4 w-full">
          <div className="text-center mb-3">
            <p className="text-xs text-muted mb-1 font-medium">Wallet Address</p>
            <div className="flex items-center justify-center gap-2">
              <p className="text-sm font-mono font-bold text-primary bg-abyss px-3 py-1.5 rounded-xl border border-border-subtle shadow-sm">
                {formatAddress(qr?.BEB20)}
              </p>
            </div>
            <p className="text-[10px] text-muted mt-2 break-all font-mono">
              {qr?.BEB20}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-2 w-full">
          <button
            onClick={handleCopyAddress}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-abyss hover:bg-navy border border-border-subtle hover:border-primary rounded-xl transition-all duration-300 group shadow-sm"
          >
            {copied ? (
              <>
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold text-accent">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                <span className="text-xs font-bold text-ink group-hover:text-primary transition-colors">
                  Copy Address
                </span>
              </>
            )}
          </button>

          <button
            onClick={handleDownloadQR}
            disabled={downloading}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-light border border-primary/30 rounded-xl transition-all duration-300 group shadow-md"
          >
            {downloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span className="text-xs font-bold text-white">Downloading...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-white" />
                <span className="text-xs font-bold text-white">
                  Download QR
                </span>
              </>
            )}
          </button>
        </div>

        {/* Warning Note */}
        <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 w-full">
          <p className="text-[10px] text-amber-400 text-center font-medium">
            ⚠️ Send only USDT (BEP-20) to this address. Sending any other coin may result in permanent loss.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BEP20QR;