"use client";

import { useEffect, useRef, useState } from "react";
import { CloudCheck, CloudOff, Download, RefreshCw, X } from "lucide-react";

type State = "saving" | "ready" | "failed" | "reload" | "unsupported";
type InstallPrompt = Event & { prompt(): Promise<{outcome: "accepted" | "dismissed"}> };

function checkCache(worker: ServiceWorker, repair: boolean): Promise<State> {
  const chunks = Array.from(document.querySelectorAll("script[src], link[rel=stylesheet]"))
    .map(asset => new URL(asset.getAttribute("src") || asset.getAttribute("href")!,location.href).pathname)
    .filter(path => path.startsWith("/_next/static/"));
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const finish = (state: State) => {
      clearTimeout(timeout);
      channel.port1.close();
      resolve(state);
    };
    const timeout = setTimeout(() => finish("failed"), 30000);
    channel.port1.onmessage = event => finish(event.data);
    worker.postMessage({type: "CHECK_OFFLINE", chunks, repair}, [channel.port2]);
  });
}

export function OfflineStatus() {
  const [state,setState] = useState<State>("saving");
  const [offline,setOffline] = useState(false);
  const [installed,setInstalled] = useState(false);
  const [prompt,setPrompt] = useState<InstallPrompt | null>(null);
  const [retry,setRetry] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const onInstall = () => {setInstalled(true); setPrompt(null);};
    if (matchMedia("(display-mode: standalone)").matches ||
        (navigator as Navigator & {standalone?: boolean}).standalone) onInstall();
    window.addEventListener("beforeinstallprompt",onPrompt);
    window.addEventListener("appinstalled",onInstall);
    return () => {
      window.removeEventListener("beforeinstallprompt",onPrompt);
      window.removeEventListener("appinstalled",onInstall);
    };
  },[]);

  useEffect(() => {
    const sw = navigator.serviceWorker;
    let current = true;
    let checkId = 0;
    async function verify() {
      const id = ++checkId;
      const worker = sw.controller;
      if (!worker) return;
      const result = await checkCache(worker,navigator.onLine).catch(() => "failed" as const);
      if (current && id === checkId) setState(result);
    }
    async function connect() {
      setOffline(!navigator.onLine);
      if (!sw) {setState("unsupported"); return;}
      if (sw.controller) void verify();
      else if (!navigator.onLine) {setState("failed"); return;}
      if (!navigator.onLine) return;
      try {
        const registration = await sw.register("/sw.js",{updateViaCache:"none"});
        const pending = registration.installing;
        if (pending) {
          pending.addEventListener("statechange",() => {
            if (current && pending.state === "redundant" && !sw.controller) setState("failed");
          });
        } else if (!sw.controller && !registration.active) {
          if (current) setState("failed");
        }
      } catch {
        if (current && !sw.controller) setState("failed");
      }
    }
    const visible = () => { if (sw && !document.hidden) void verify(); };
    sw?.addEventListener("controllerchange",verify);
    window.addEventListener("online",connect);
    window.addEventListener("offline",connect);
    document.addEventListener("visibilitychange",visible);
    void connect();
    return () => {
      current = false;
      sw?.removeEventListener("controllerchange",verify);
      window.removeEventListener("online",connect);
      window.removeEventListener("offline",connect);
      document.removeEventListener("visibilitychange",visible);
    };
  },[retry]);

  const label = {
    saving:"Menyimpan…", ready:offline?"Mode offline":"Siap offline",
    failed:"Belum siap", reload:"Muat ulang", unsupported:"Hanya online",
  }[state];
  const Icon = state==="ready" && !offline ? CloudCheck :
    state==="saving" || state==="reload" ? RefreshCw : CloudOff;
  return <>
    <button className="offline-status" onClick={()=>dialog.current?.showModal()} aria-haspopup="dialog">
      <Icon/><span role="status">{label}</span>
    </button>
    <dialog className="offline-dialog" ref={dialog} aria-labelledby="offline-title">
      <div className="between">
        <h2 id="offline-title">Akses offline</h2>
        <button className="icon" aria-label="Tutup akses offline" onClick={()=>dialog.current?.close()}><X/></button>
      </div>
      <p role="status">{{
        saving:"Tunggu hingga semua grafik, data dan slide tersimpan sebelum memutus koneksi.",
        ready:"Seluruh tampilan, grafik, data agregat dan slide siap dibuka tanpa internet di perangkat ini.",
        failed:"Penyimpanan belum lengkap. Periksa koneksi internet dan ruang penyimpanan, lalu coba lagi.",
        reload:"Versi tersimpan berbeda dari tampilan ini. Muat ulang sebelum memulai presentasi.",
        unsupported:"Browser ini tidak mendukung penyimpanan offline. Gunakan Chrome atau Safari melalui HTTPS.",
      }[state]}</p>
      {state==="failed" && <button className="btn" onClick={()=>{setState("saving");setRetry(n=>n+1);}}>Coba lagi</button>}
      {state==="reload" && <button className="btn" onClick={()=>location.reload()}>Muat ulang</button>}
      {!installed && state!=="unsupported" && <>
        <h3>Pasang di layar utama</h3>
        {prompt ? <button className="btn primary" onClick={async()=>{
          setPrompt(null);
          await prompt.prompt();
        }}><Download/>Pasang Litbang</button> :
          <p>Di Chrome, pilih menu lalu <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>. Di Safari, pilih <b>Bagikan → Tambah ke Layar Utama</b>.</p>}
        <p>Buka dari ikon Litbang saat masih online dan tunggu “Siap offline”.</p>
      </>}
    </dialog>
  </>;
}
