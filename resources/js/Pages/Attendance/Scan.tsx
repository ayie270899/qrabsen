import { useEffect, useState, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { ArrowLeft, Loader2, Play, Square } from 'lucide-react';
import { toast, Toaster } from 'sonner';

export default function Scan() {
    const [processing, setProcessing] = useState(false);
    const [isActive, setIsActive] = useState(false);
    const scannerInst = useRef<Html5QrcodeScanner | null>(null);

    const startScan = () => {
        setIsActive(true);
        setTimeout(() => {
            const scanner = new Html5QrcodeScanner(
                "reader",
                { fps: 10, qrbox: { width: 250, height: 250 } },
                /* verbose= */ false
            );
            scanner.render(onScanSuccess, (e) => {});
            scannerInst.current = scanner;
        }, 100);
    };

    const stopScan = async () => {
        if (scannerInst.current) {
            try {
                await scannerInst.current.clear();
                scannerInst.current = null;
            } catch (e) { console.error(e); }
        }
        setIsActive(false);
    };

    useEffect(() => {
        return () => { if (scannerInst.current) scannerInst.current.clear().catch(e => {}); };
    }, []);

    function onScanSuccess(decodedText: string) {
        if (processing) return;
        setProcessing(true);
        stopScan();

        router.post('/attendance', { qr_token: decodedText }, {
            onSuccess: (page) => {
                const props = page.props as any;
                if (props.flash?.error) toast.error(props.flash.error);
                else toast.success(props.flash?.success ?? 'Absen Berhasil');
                setTimeout(() => setProcessing(false), 2000);
            },
            onError: () => {
                toast.error("Gagal memproses.");
                setProcessing(false);
            },
            preserveScroll: true,
        });
    }

    return (
        <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
            <Head title="Scan QR" />
            <Toaster position="top-center" richColors />

            <div className="w-full max-w-md">
                <div className="flex items-center gap-4 mb-6">
                    <button onClick={() => router.visit('/dashboard')} className="p-2 hover:bg-gray-200 rounded">
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-xl font-bold">Scanner QR</h1>
                </div>

                <div className="bg-white p-6 rounded shadow-sm text-center">
                    {!isActive ? (
                        <div className="py-10">
                            <button 
                                onClick={startScan}
                                className="bg-blue-600 text-white px-6 py-3 rounded font-bold flex items-center gap-2 mx-auto"
                            >
                                <Play size={18} /> NYALAKAN KAMERA
                            </button>
                            <p className="mt-4 text-sm text-gray-500">Klik tombol di atas untuk mulai absen.</p>
                        </div>
                    ) : (
                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-sm font-bold text-gray-600">Arahkan ke Kode QR</span>
                                <button onClick={stopScan} className="text-red-600 text-xs font-bold flex items-center gap-1">
                                    <Square size={14} /> STOP
                                </button>
                            </div>
                            <div className="relative border-4 border-gray-100 rounded-lg overflow-hidden">
                                <div id="reader" className="w-full aspect-square"></div>
                                {processing && (
                                    <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center">
                                        <Loader2 className="animate-spin text-blue-600 mb-2" />
                                        <span className="text-xs font-bold">Memproses...</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
